# Gerenciador de abas independentes em Electron

Este projeto cria uma janela do Electron na qual você pode cadastrar quantas abas quiser, cada uma com URL e sessão independente (ideal para usar logins diferentes). O aplicativo também intercepta downloads feitos dentro de cada aba, permitindo escolher a pasta onde salvar os arquivos.

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm (instalado junto com o Node.js)

> 💡 Se estiver atrás de um proxy corporativo, configure as variáveis `HTTP_PROXY`/`HTTPS_PROXY` ou o arquivo `.npmrc` antes de instalar as dependências.

## Como baixar e executar

1. Clone ou baixe este repositório:
   ```bash
   git clone https://github.com/seu-usuario/seu-repo.git
   cd seu-repo
   ```
   > Para baixar um arquivo `.zip` diretamente pelo GitHub, clique em **Code → Download ZIP**, extraia o conteúdo (por exemplo,
   > com "Extrair tudo" no Windows ou `unzip <arquivo>.zip` no macOS/Linux) e abra a pasta extraída no terminal/Editor antes
   > de seguir para o próximo passo.

2. Instale as dependências:
   ```bash
   npm install
   ```
   - Caso receba erro 403 ao baixar o pacote `electron`, tente novamente mais tarde ou utilize o mirror oficial:
     ```bash
     npm install --save-dev electron --registry=https://registry.npmmirror.com
     ```
     Em ambientes offline, faça o download manual do pacote `.tgz` do Electron e instale com `npm install ./electron-<versao>.tgz`.

3. Inicie o aplicativo:
   ```bash
   npm start
   ```

## Como usar

1. Preencha o nome da aba (por exemplo, "Cliente 1").
2. Informe a URL que a aba deve abrir (por exemplo, `https://app.exemplo.com`).
3. Clique em **Adicionar aba**. Uma nova aba será criada com sessão isolada.
4. Sempre que um site iniciar um download, uma janela de salvamento aparecerá para você escolher onde guardar o arquivo.

## Estrutura dos arquivos principais

- `main.js`: cria a janela principal e registra os manipuladores de download por partição.
- `preload.js`: expõe a API segura que informa novas partições ao processo principal.
- `renderer.js`: controla o formulário, a barra de abas e os webviews com sessões independentes.
- `index.html`: layout da interface com o formulário e o espaço das abas.

## Scripts disponíveis

- `npm start`: executa o aplicativo em modo desenvolvimento.

Sinta-se à vontade para adaptar estilos, funcionalidades e adicionar persistência das abas conforme a sua necessidade.
