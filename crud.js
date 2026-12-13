{% comment %} Use: {% render 'cart-add', product: product %} {% endcomment %}

<button type="button" id="add-btn-{{ product.id }}">Add to Cart</button>

<script>
document.getElementById('add-btn-{{ product.id }}').addEventListener('click', function () {
  const variantId = {{ product.selected_or_first_available_variant.id }};

  fetch(window.Shopify.routes.root + 'cart/add.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ items: [{ id: variantId, quantity: 1 }] })
  })
    .then(function (response) {
      return response.json().then(function (data) {
        if (!response.ok) throw new Error(data.description || data.message);
        return data;
      });
    })
    .then(function (data) {
      console.log('add success:', data);
      alert('Product cart me add ho gaya');
    })
    .catch(function (error) {
      alert('Error: ' + error.message);
    });
});
</script>




{% comment %} Use: {% render 'cart-change', product: product %} {% endcomment %}

<button type="button" id="change-btn-{{ product.id }}">Change Quantity</button>

<script>
document.getElementById('change-btn-{{ product.id }}').addEventListener('click', function () {
  const variantId = {{ product.selected_or_first_available_variant.id }};

  fetch(window.Shopify.routes.root + 'cart/change.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ id: String(variantId), quantity: 3 })
  })
    .then(function (response) {
      return response.json().then(function (data) {
        if (!response.ok) throw new Error(data.description || data.message);
        return data;
      });
    })
    .then(function (data) {
      console.log('change success:', data);
      alert('Quantity 3 ho gayi');
    })
    .catch(function (error) {
      alert('Error: ' + error.message);
    });
});
</script>



{% comment %} Use: {% render 'cart-update', product: product %} {% endcomment %}

<button type="button" id="update-btn-{{ product.id }}">Update Cart</button>

<script>
document.getElementById('update-btn-{{ product.id }}').addEventListener('click', function () {
  const variantId = {{ product.selected_or_first_available_variant.id }};

  fetch(window.Shopify.routes.root + 'cart/update.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ updates: { [variantId]: 5 } })
  })
    .then(function (response) {
      return response.json().then(function (data) {
        if (!response.ok) throw new Error(data.description || data.message);
        return data;
      });
    })
    .then(function (data) {
      console.log('update success:', data);
      alert('Cart update ho gaya, quantity 5');
    })
    .catch(function (error) {
      alert('Error: ' + error.message);
    });
});
</script>


<script>
  document.addEventListener('DOMContentLoaded', function () {

  const addButton = document.querySelector('#add-multiple-to-cart');

  addButton.addEventListener('click', async function () {

    const items = [];

    document.querySelectorAll('.product-card').forEach((product) => {

      const variantId = product.querySelector('[name="id"]')?.value;
      const quantity = product.querySelector('[name="quantity"]')?.value || 1;

      if (variantId) {
        items.push({
          id: Number(variantId),
          quantity: Number(quantity)
        });
      }

    });

    if (!items.length) return;

    try {
      const response = await fetch('/cart/add.js', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ items: items })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.description || 'Unable to add products');
      }

      window.location.href = '/cart';

    } catch (error) {
      console.error(error);
      alert(error.message);
    }

  });

});
</script>
