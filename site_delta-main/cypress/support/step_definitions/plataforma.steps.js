import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

const Dado = Given;
const Quando = When;
const Entao = Then;

Dado("que o usuario acesse o sistema automationexercise", () => {
  cy.visit("https://automationexercise.com/");
  cy.wait(1000);
});

Quando("clica no botão de cadastro", () => {
    cy.get('.shop-menu > .nav > :nth-child(4) > a').click();
});

Quando("preeche o primeiro formulário", () => {
    cy.get('[data-qa="signup-name"]').type('testecypress');
    cy.get('[data-qa="signup-email"]').type('milenalf@gmail.com');
});

Quando("o usuario acionar o botão Signup", () => {
    cy.get('[data-qa="signup-button"]').click();
});

Quando("o preeche o segundo formulário", () => {
    cy.get(':nth-child(3) > .top > [data-qa="title"] > span > [name="title"]').click();
    cy.get('[data-qa="password"]').type('Abcd@123');
    cy.get('[data-qa="first_name"]').type('Teste');
    cy.get('[data-qa="last_name"]').type('Workshop');
    cy.get('[data-qa="address"]').type('QD43 Conj A');
    cy.get('[data-qa="country"]').contains('India').should('be.visible');
    cy.get('[data-qa="state"]').type('State Test')
    cy.get('[data-qa="city"]').type('City Test')
    cy.get('[data-qa="zipcode"]').type('0000')
    cy.get('[data-qa="mobile_number"]').type('61 98453-5423')

});

Quando("clica no botão de cadastro novamente", () => {
    cy.get('[data-qa="create-account"]').click();
});

Entao("o usuario será cadastrado no sistema", () => {
    cy.contains("Account Created!").should('be.visible');
});