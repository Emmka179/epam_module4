const BasePage = require('./BasePage');

class CheckoutPage extends BasePage {
  constructor() {
    super('/checkout');
  }

  get confirmCartButton() { return $('[data-test="proceed-1"]'); }
  get confirmAccountButton() { return $('[data-test="proceed-2"]'); }
  get confirmAddressButton() { return $('[data-test="proceed-3"]'); }
  get finishButton() { return $('[data-test="finish"]'); }

  get countrySelect() { return $('[data-test="country"]'); }
  get postalCodeInput() { return $('[data-test="postal_code"]'); }
  get houseNumberInput() { return $('[data-test="house_number"]'); }
  get cityInput() { return $('[data-test="city"]'); }

  get paymentMethodSelect() { return $('[data-test="payment-method"]'); }
  get cardNumberInput() { return $('[data-test="credit_card_number"]'); }
  get expirationDateInput() { return $('[data-test="expiration_date"]'); }
  get cvvInput() { return $('[data-test="cvv"]'); }
  get cardHolderInput() { return $('[data-test="card_holder_name"]'); }
  get paymentMessage() { return $('[data-test="payment-success-message"]'); }
  get orderConfirmation() { return $('#order-confirmation'); }

  async clickButton(button) {
    await button.waitForClickable();
    await button.click();
  }

  async confirmCart() {
    await this.clickButton(this.confirmCartButton);
  }

  async confirmAccount() {
    await this.clickButton(this.confirmAccountButton);
  }

  async enterAddress(address) {
    await this.waitForElement(this.countrySelect);
    await this.countrySelect.selectByAttribute('value', address.countryCode);
    await this.postalCodeInput.setValue(address.postalCode);
    await this.cityInput.clearValue();
    await this.houseNumberInput.setValue(address.houseNumber);
    await browser.waitUntil(
      async () => (await this.cityInput.getValue()) !== '',
      { timeoutMsg: 'City was not filled automatically' }
    );
  }

  async confirmAddress() {
    await this.clickButton(this.confirmAddressButton);
  }

  async enterCreditCard(card) {
    await this.waitForElement(this.paymentMethodSelect);
    await this.paymentMethodSelect.selectByAttribute('value', 'credit-card');
    await this.cardNumberInput.setValue(card.number);
    await this.expirationDateInput.setValue(card.expirationDate);
    await this.cvvInput.setValue(card.cvv);
    await this.cardHolderInput.setValue(card.holder);
  }

  async checkPayment() {
    await this.clickButton(this.finishButton);
    await this.waitForElement(this.paymentMessage);
  }

  async confirmOrder() {
    await this.clickButton(this.finishButton);
  }

  async getOrderConfirmation() {
    await this.waitForElement(this.orderConfirmation);
    return await this.orderConfirmation.getText();
  }

  async clearCart() {
    await browser.execute(() => sessionStorage.clear());
  }
}

module.exports = new CheckoutPage();
