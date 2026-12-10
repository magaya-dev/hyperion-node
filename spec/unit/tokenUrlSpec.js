/**
 * Which token endpoint index.js hands the native addon. The addon is Windows-only, so it is
 * replaced by a stub that records the URL; MAGAYA_IDENTITY_TOKEN_URL selects the endpoint.
 */
const os = require('os');
const path = require('path');
const mock = require('mock-require');

const INDEX = path.join(__dirname, '../../index.js');
const IS4 = 'https://identity.magaya.com/connect/token';
const KEYCLOAK = 'https://kc.mycldqa.com/realms/MagayaQA/protocol/openid-connect/token';

describe('token URL', () => {
    let calls;

    function load(env) {
        calls = { connect: null, getAccessToken: [] };
        if (env === undefined) {
            delete process.env.MAGAYA_IDENTITY_TOKEN_URL;
        } else {
            process.env.MAGAYA_IDENTITY_TOKEN_URL = env;
        }
        mock(path.join(__dirname, '../../bin', os.arch(), 'hyperion'), {
            connect: (argv, api) => {
                calls.connect = { tokenUrl: api && api.tokenUrl };
                const clientId = api && api.clientId ? api.clientId : api;
                return {
                    async: {},
                    hyperion: {},
                    [clientId]: {
                        getAccessToken: (url, id, done) => {
                            calls.getAccessToken.push({ url, id });
                            done(null, 'access-token');
                        }
                    }
                };
            }
        });
        mock('@magaya/hyperion-algorithms', function Algorithms() {});
        mock('@magaya/hyperion-write-access', function WriteAccess() {});
        return mock.reRequire(INDEX);
    }

    afterEach(() => {
        mock.stopAll();
        delete process.env.MAGAYA_IDENTITY_TOKEN_URL;
    });

    it('defaults to IdentityServer4', async () => {
        const hyperion = load(undefined)([], { clientId: 'magaya-qbo', apiKey: 'key' });
        await hyperion.connection['magaya-qbo'].getAccessToken();
        expect(calls.connect.tokenUrl).toBe(IS4);
        expect(calls.getAccessToken).toEqual([{ url: IS4, id: 'magaya-qbo' }]);
    });

    it('uses MAGAYA_IDENTITY_TOKEN_URL for the key and for every access token', async () => {
        const hyperion = load(KEYCLOAK)([], { clientId: 'magaya-qbo', apiKey: 'key' });
        await hyperion.connection['magaya-qbo'].getAccessToken();
        expect(calls.connect.tokenUrl).toBe(KEYCLOAK);
        expect(calls.getAccessToken).toEqual([{ url: KEYCLOAK, id: 'magaya-qbo' }]);
    });

    it('passes the URL when the api is a client id string (livetrack, shipping)', async () => {
        const hyperion = load(KEYCLOAK)([], 'livetrack');
        await hyperion.connection.livetrack.getAccessToken();
        expect(calls.getAccessToken).toEqual([{ url: KEYCLOAK, id: 'livetrack' }]);
    });
});
