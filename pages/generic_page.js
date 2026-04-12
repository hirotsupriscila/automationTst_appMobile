const { I } = inject();

module.exports = {

  waitForElement(element, time) {
    I.waitForElement(element, time);
  },

  seeElement(element) {
    I.seeElement(element);
  },

  waitApp(time) {
    I.wait(time); // pausa 
  }

};
