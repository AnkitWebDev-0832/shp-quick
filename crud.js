// 1. Add to Cart
<button id="add-btn">Add to Cart</button>

<script>
document.querySelector('#add-btn').addEventListener('click', async () => {
  const variantId = {{ product.selected_or_first_available_variant.id }};

  const response = await fetch('/cart/add.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id: variantId,
      quantity: 1
    })
  });

  const data = await response.json();
  console.log(data);
});
</script>


  // 2. Multiple Products Add to Cart
<button id="add-multiple">Add All to Cart</button>

<script>
document.querySelector('#add-multiple').addEventListener('click', async () => {
  const items = [];

  document.querySelectorAll('.product-card').forEach(card => {
    const id = card.querySelector('[name="id"]')?.value;
    const quantity = card.querySelector('[name="quantity"]')?.value || 1;

    if (id) {
      items.push({
        id: Number(id),
        quantity: Number(quantity)
      });
    }
  });

  const response = await fetch('/cart/add.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items })
  });

  const data = await response.json();

  if (response.ok) {
    window.location.href = '/cart';
  } else {
    alert(data.description);
  }
});
</script>


// 3. Change Quantity
fetch('/cart/change.js', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    line: 1,
    quantity: 3
  })
})
.then(res => res.json())
.then(data => console.log(data));

// 4. Update Cart
fetch('/cart/update.js', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    updates: {
      123456789: 5
    }
  })
})
.then(res => res.json())
.then(data => console.log(data));

// 5. Remove Product from Cart
fetch('/cart/change.js', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    line: 1,
    quantity: 0
  })
})
.then(res => res.json())
.then(data => console.log(data));
