const fs = require('fs');
const path = require('path');

const prismaClientIndexPath = path.resolve(__dirname, '../../../backend/node_modules/.prisma/client/index.d.ts');
const frontendEnumsPath = path.resolve(__dirname, '../../../frontend/src/types/enums.ts');

const prismaIndexFile = fs.readFileSync(prismaClientIndexPath, 'utf-8');

const enumRegex = /export (?:const|type) (\w+) ?: ?(?:typeof \$Enums.(\w+) \|\| )?{\n([\s\S]*?)\n};/g;

let enumsString = '// This file is auto-generated. Do not edit directly.\n\n';

let match;
while ((match = enumRegex.exec(prismaIndexFile)) !== null) {
    // eslint-disable-next-line no-unused-vars
    const [_, enumName, , enumBody] = match;

    const transformedEnumBody = enumBody.replace(/(\w+)\s*:\s*'(\w+)'/g, "$1 = '$2'");

    enumsString += `export enum ${enumName} {\n${transformedEnumBody}\n}\n\n`;
}

fs.writeFileSync(frontendEnumsPath, enumsString);
console.log('Frontend enums generated successfully.');
