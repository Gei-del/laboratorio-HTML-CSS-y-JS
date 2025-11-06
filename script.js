
    // valor inicial
    let contador = 0;

    // elementos
    const contadorInput = document.getElementById('contador');
    const btnIncrementar = document.getElementById('incrementar');
    const btnDecrementar = document.getElementById('decrementar');

    // función para actualizar
    function actualizarContador() {
      contadorInput.value = contador;

      if (contador >= 10) {
        contadorInput.classList.add('alto');
      } else {
        contadorInput.classList.remove('alto');
      }
    }

    // eventos
    btnIncrementar.addEventListener('click', () => {
      contador++;
      actualizarContador();
    });

    btnDecrementar.addEventListener('click', () => {
      contador--;
      actualizarContador();
    });
