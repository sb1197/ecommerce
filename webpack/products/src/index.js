import { faker } from '@faker-js/faker';


const products = `
<div>
    <h2>Products</h2>
    <ul>
    ${Array.from({ length: 5 }, () => `<li>${faker.commerce.productName()}</li>`).join('')}
    </ul>
</div>
`;

document.querySelector('#container-root').innerHTML = products;