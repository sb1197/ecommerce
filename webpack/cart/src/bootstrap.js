
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const cartText = `
<div>
    <h2>Cart</h2>
    <div>
    You have ${Math.round(randomInt(1, 100))} items in your cart.
    </div>
</div>
`;

document.querySelector('#dev-cart').innerHTML = cartText;
