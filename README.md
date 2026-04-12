# 📱 Projeto de Automação Mobile com CodeceptJS + Appium

## 1. Pré-requisitos no macOS

Antes de rodar os testes, configure o ambiente:

- **Node.js**
  ```bash
  brew install node
  node -v
  
- **JAVA**
    ```bash
    brew install openjdk@17
    java -version

- **Android SDK e Emulador**

    -  Instale o Android Studio. 
    - Configure variáveis de ambiente no ~/.zshrc ou ~/.bashrc:

        ```bash
        export ANDROID_HOME=$HOME/Library/Android/sdk
        export PATH=$ANDROID_HOME/emulator:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools:$PATH
        ```

- **APPIUM**

    ```bash
    npm install -g appium
    appium driver install uiautomator2
    appium driver install xcuitest

    ```
     - Execute o Appium-Web: https://inspector.appiumpro.com/

- **CodeceptJS**

    ```bash
    npm install codeceptjs --save-dev
    ```


## 2. Estrutura do Projeto

```bash
automationTst_appMobile/
├── features/                # Cenários Gherkin (.feature)
│   └── basic.feature
├── pages/                   # Page Objects
│   ├── login_page.js
│   ├── home_page.js
│   └── generic_page.js
├── step_definitions/        # Steps Gherkin
│   ├── login_steps.js
│   ├── home_steps.js
│   └── generic_steps.js
├── server/                  # Scripts bootstrap/teardown
│   ├── bootstrap.js
│   └── teardown.js
├── output/                  # Relatórios e screenshots
├── steps_file.js            # Arquivo padrão do CodeceptJS
└── codecept.conf.js         # Configuração principal
```

## 3. Execução dos Testes

- Android
```bash
npm run android

```

- iOS
```bash
npm run ios

```

## 4. Fluxo de Execução

1. O CodeceptJS lê os cenários .feature.

2. Cada step é mapeado para um método em *_steps.js.

3. Os steps chamam métodos dos Page Objects (login_page, home_page, generic_page).

4. O Appium executa os comandos no emulador/dispositivo.

5. Relatórios e screenshots são salvos em output/.