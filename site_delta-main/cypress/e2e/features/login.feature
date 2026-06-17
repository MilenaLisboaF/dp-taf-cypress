# language: pt

Funcionalidade: Login Swag Labs

  Cenário: Login com sucesso
    Dado que o usuario acesse o site Swag Labs
    E preencha o campo usuario e o campo senha
    Quando acionar o botão login
    Então o usuario será direcionado para a pagina inicial do sistema
    
  Cenário: Login incorreto
    Dado que o usuario acesse o site Swag Labs
    E preencha o campo usuario e o campo senha com dados incorretos
    Quando acionar o botão login
    Então o sistema irá apresentar uma mensagem de erro