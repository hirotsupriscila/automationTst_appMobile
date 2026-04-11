module.exports = {
    bootstrap: async () => {
      console.log('Test bootstrap'); // executa antes dos testes
      // aqui você pode colocar inicializações, ex: start de servidor
    },
  
    teardown: async () => {
      console.log('Test teardown'); // executa depois dos testes
      // aqui você pode colocar finalizações, ex: stop de servidor
    }
  };
  