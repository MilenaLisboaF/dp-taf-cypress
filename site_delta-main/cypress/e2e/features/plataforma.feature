# language: pt

Funcionalidade: Cadastro na plataforma

  Cenário: Cadastro no sistema com sucesso
    Dado que o usuario acesse o sistema automationexercise
    E clica no botão de cadastro
    E preeche o primeiro formulário
    E o usuario acionar o botão Signup
    E o preeche o segundo formulário
    E clica no botão de cadastro novamente
    Então o usuario será cadastrado no sistema