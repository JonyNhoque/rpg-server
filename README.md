# RPG Server - Plugin para Multiplayer no RPG Maker MV

## Índice
- [Requisitos](#-requisitos)
- [Instalação](#-instalação)
- [Configuração](#-configuração)
- [Uso Básico](#-uso-básico)
- [Exemplos Avançados](#-exemplos-avançados)
- [FAQ](#-faq)
- [Contribuição](#-contribuição)
- [Licença](#-licença)

## Requisitos

| Componente           | Versão     | Notas                          |
|----------------------|------------|--------------------------------|
| RPG Maker MV         | 1.6.2+     |                                |
| Node.js              | 16.x+      |                                |
| NW.js (macOS)        | 0.48.4     | Específico para compatibilidade|

## Instalação

### Passo a Passo:

1. **Clone o repositório**:
   ```bash
   git clone https://github.com/seu-usuario/rpg-server.git
   cd rpg-server

2. **Instale as dependências**:
```js
npm install
```

3. **Configuração do NWJS no macOS**:
```bash
curl -LO https://dl.nwjs.io/v0.48.4/nwjs-sdk-v0.48.4-osx-x64.zip
unzip nwjs-sdk-v0.48.4-osx-x64.zip
cp nwjs-sdk-v0.48.4-osx-x64/nwjs.app/Contents/MacOS/nwjs "/path/do/RPG Maker MV.app/Contents/MacOS/nwjs-osx-test/Game"
```

### Configuração Rápida:

1. **Adicione os plugins ao seu projeto**:
- NetworkCore.js
- NetworkManager.js

2. **Configure o endpoint do servidor**:
No arquivo NetworkManager.js
```js
NetworkManager.serverUrl = "http://localhost:3000";
```

### Uso Básico
Através de eventos com script no projeto.
1. **Exemplo 1: Conexão Inicial**:
```js
NetworkManager.sendRequest("/player/connect", {
    playerName: $gamePlayer.name(),
    mapId: $gameMap.mapId(),
    position: { x: $gamePlayer.x, y: $gamePlayer.y }
}, response => {
    $gameMessage.add(response.message);
});
```

### Contribuição

Baseado no trabalho de [Esseh](https://github.com/Esseh/RPG-Maker-MV-Networking).

### Links Úteis:
- [Documentação do NW.js](https://nwjs.io)
- [Repositório Original](https://github.com/Esseh/RPG-Maker-MV-Networking)
- [Baixar v0.48.4](https://dl.nwjs.io/v0.48.4/nwjs-sdk-v0.48.4-osx-x64.zip "Versão compatível com macOS")