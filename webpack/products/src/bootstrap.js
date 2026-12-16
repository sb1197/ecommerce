import { faker } from '@faker-js/faker';

const mount = (el) => {
    const products = `
        <div>
            <h2>Products</h2>
            <ul>
            ${Array.from({ length: 5 }, () => `<li>${faker.commerce.productName()}</li>`).join('')}
            </ul>
        </div>
        `;

    el.innerHTML = products;
};

// If we are in development and in isolation, call mount immediately
if (process.env.NODE_ENV === 'development') {
    const devRoot = document.querySelector('#dev-products');

    if (devRoot) {
        mount(devRoot);
    }
}

// If we are running through container then we should export the mount function
export { mount };
