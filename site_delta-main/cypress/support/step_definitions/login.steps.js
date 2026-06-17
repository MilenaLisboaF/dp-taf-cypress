import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

const Dado = Given;
const Quando = When;
const Entao = Then;

Dado("que o usuario acesse o site Swag Labs", () => {
  cy.visit("https://www.saucedemo.com/");
  cy.wait(5000);
});

Quando("preencha o campo usuario e o campo senha", () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    
});

Quando("preencha o campo usuario e o campo senha com dados incorretos", () => {
    cy.get('[data-test="username"]').type('blabla');
    cy.get('[data-test="password"]').type('secret_sauce');
    
});

Quando("acionar o botão login", () => {
    cy.get('[data-test="login-button"]').click();
   
});

Entao("o usuario será direcionado para a pagina inicial do sistema", () => {
    cy.contains("Swag Labs")
  
});

Entao("o sistema irá apresentar uma mensagem de erro", () => {
    cy.contains("Epic sadface: Username and password do not match any user in this service").should('be.visible');
  
});