gerar e rodar migration

1 - $ npm install typeorm@^3.0.0 --save-dev

2- $ npx typeorm-ts-node-commonjs migration:create src/migrations/CreateUsersTable

3 - $ npx typeorm-ts-node-commonjs migration:run --dataSource ./src/data-source.ts