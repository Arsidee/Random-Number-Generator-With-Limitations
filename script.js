document.getElementById('generate-btn').addEventListener('click', function() {
  var min = parseInt(document.getElementById('min-input').value);
  var max = parseInt(document.getElementById('max-input').value);
  var quantity = parseInt(document.getElementById('quantity-input').value);

  if (!isNaN(min) && !isNaN(max) && !isNaN(quantity) && min <= max && quantity > 0) {
    var output = document.getElementById('output');
    output.innerHTML = '';

    for (var i = 0; i < quantity; i++) {
      var number = Math.floor(Math.random() * (max - min + 1)) + min;
      var li = document.createElement('li');
      li.textContent = number;
      output.appendChild(li);
    }
  }
});

document.getElementById('clear-btn').addEventListener('click', function() {
  document.getElementById('output').innerHTML = '';
});
