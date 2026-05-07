import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

const Dado = Given;
const Quando = When;
const Entao = Then;

Dado("que o usuario acessa o site da Deltapoint", () => {
  cy.visit("https://deltapoint.com.br/");
  cy.wait(5000);
});

Quando("o usuario navega e aciona todas as opções do menu", () => {
  cy.get('.cky-notice-btn-wrapper > .cky-btn-accept').click();
  cy.get('.elementor-menu-toggle__icon--open').click();
  cy.wait(3000);
  cy.get('#menu-2-e79982c > .menu-item-3667 > .elementor-item').click();
  cy.wait(3000);
  cy.get('.elementor-menu-toggle__icon--open').click();
  cy.wait(3000)
  cy.get('#menu-2-e79982c > .menu-item-5452 > .elementor-item').scrollIntoView().click();
  cy.wait(3000);
  cy.get('.elementor-menu-toggle__icon--open').scrollIntoView().click();
  cy.wait(200)
  cy.get('#menu-2-e79982c > .menu-item-3669 > .elementor-item').click();

  
});

Quando("aciona a opção de Contato e preecha os campos", () => {
  cy.get('[name="form_fields[name]"]').type('Testes Automatizados Da silva');
  cy.wait(200);
  cy.get('[name="form_fields[email]"]').type('testes@gmail.com');
  cy.wait(200);
  cy.get('[name="form_fields[field_38af088]"]').type('Testes LTDA');
  cy.wait(200);
  cy.get('[name="form_fields[whatsapp]"]').type('6199999999');
  
});

Entao("o sistema ira redirecionar para as telas desejadas", () => {
  
});