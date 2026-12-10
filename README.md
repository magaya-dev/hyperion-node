# Hyperion-Node - Gateway to Hyperion in Node

## Intro
Project hosting hyperion which can be included in other node projects.

```js
// process.argv needs to include an entry '--connection-string'
// the second parameter is the unique identifier of the application connecting to the database
const hyperion = require('@magaya/hyperion-node')(process.argv, 'extension-example');

// hyperion.algorithm   - access to algorithms
// hyperion.connection  - access to raw hyperion connection
// hyperion.dbx         - access to hyperion database namespaces
// hyperion.dbw         - access to hyperion write access functionality
hyperion.algorithm.findFirst(hyperion.dbx.using(hyperion.dbx.Warehousing.PickupOrder.ListByNumber))
    .then(pickup => console.log(pickup.Number));
```

## Compatibility

In production, Magaya will handle all the dependencies to ensure the extensions (NodeJS apps) run accordingly, matching compatible versions of the Magaya Explorer, NodeJS, npm and the related Hyperion packages.

In development, you'll need to install the tools that are compatible with the version of Magaya you're using, check the table below:

| Magaya        | NodeJS        |
| ------------- | ------------- |
| v14.2.0      | 20.3.0 [64 bits](https://nodejs.org/dist/v20.3.0/node-v20.3.0-x64.msi)  |
| v12.5.2      | 20.3.0 [32 bits](https://nodejs.org/dist/v20.3.0/node-v20.3.0-x86.msi) [64 bits](https://nodejs.org/dist/v20.3.0/node-v20.3.0-x64.msi)  |
| v11.6.4      | 20.3.0 [32 bits](https://nodejs.org/dist/v20.3.0/node-v20.3.0-x86.msi) [64 bits](https://nodejs.org/dist/v20.3.0/node-v20.3.0-x64.msi)  |
| v11.6.0      | 16.5.0 [32 bits](https://nodejs.org/dist/v16.5.0/node-v16.5.0-x86.msi) [64 bits](https://nodejs.org/dist/v16.5.0/node-v16.5.0-x64.msi)  |
| v11.3.x      | 12.14.1 [32 bits](https://nodejs.org/dist/v12.14.1/node-v12.14.1-x86.msi) [64 bits](https://nodejs.org/dist/v12.14.1/node-v12.14.1-x64.msi)  |
| v11.2.x       | 8.11.1 [32 bits](https://nodejs.org/dist/v8.11.1/node-v8.11.1-x86.msi) [64 bits](https://nodejs.org/dist/v8.11.1/node-v8.11.1-x64.msi)  |
| v11.1.x       | 8.11.1 [32 bits](https://nodejs.org/dist/v8.11.1/node-v8.11.1-x86.msi) [64 bits](https://nodejs.org/dist/v8.11.1/node-v8.11.1-x64.msi)  |
| v11.0.3       | 8.11.1 [32 bits](https://nodejs.org/dist/v8.11.1/node-v8.11.1-x86.msi) [64 bits](https://nodejs.org/dist/v8.11.1/node-v8.11.1-x64.msi)  |

## Startup
To get started provide the module with an *application name* and the list of *application parameters*.

Starting with version 11.2 of Magaya, the second parameter can be an object, containing the unique identifier of the application connecting to the database and it's API Key, assigned during installation, for writting purposes.

```js
const hyperion = require('@magaya/hyperion-node')(process.argv, {
    'clientId' : 'extension-example',
    'apiKey' : '123456'
});
```

### Token endpoint

`getAccessToken()` redeems the extension's API key at `https://identity.magaya.com/connect/token` (IdentityServer4)
unless the `MAGAYA_IDENTITY_TOKEN_URL` environment variable names another token endpoint, such as a Keycloak realm's
`https://kc.magayacloud.com/realms/Magaya/protocol/openid-connect/token`. The key must come from the same identity
provider: a key issued by one is refused by the other.

To check it:

- `npm test` runs `spec/unit/tokenUrlSpec.js`, which replaces the native addon with a stub and checks the URL
  `index.js` hands it, with and without the variable.
- On a Communication Suite server, set `MAGAYA_IDENTITY_TOKEN_URL` and `DEBUG=hyperion-addon` for the extension, restart
  it, and look for `Token URL: <url>` in its log. With a Keycloak key in `keys.json` the extension's calls to its cloud
  service then carry Keycloak tokens.

When the second parameter is a plain client id (`'livetrack'`, `'shipping'`) and not an object, `connect` gets no
`tokenUrl`: only `getAccessToken()` uses the variable.

## Components
- algorithm
- connection
- dbx
- dbw

---

### Descriptions coming soon...

