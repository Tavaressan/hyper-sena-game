# Hyper-Sena Simulator

Um simulador completo da Hyper-Sena desenvolvido em React Native com Expo. Este projeto permite que o usuário realize apostas, escolha números manualmente ou automaticamente (Surpresinha), configure sorteios consecutivos (Teimosinha) e confira os resultados de forma interativa.

## 🚀 Funcionalidades

- **Apostas Customizadas:** Escolha entre 6 a 20 números no volante.
- **Surpresinha:** Preenchimento automático e aleatório dos números da sorte para agilizar sua aposta.
- **Teimosinha:** Concorra com a mesma aposta por sorteios consecutivos (2, 4 ou 8 concursos).
- **Sorteio:** Simulação de sorteio dos 6 números vencedores com bilhete gerado dinamicamente.
- **Resultados e Prêmios:** Verificação automática de acertos, avisando se você ganhou a Sena, Quina ou Quadra.

## 🛠️ Tecnologias Utilizadas

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [React Navigation](https://reactnavigation.org/)

## 📦 Como Executar o Projeto

1. Clone este repositório:
   ```bash
   git clone https://github.com/seu-usuario/seu-repositorio.git
   ```

2. Acesse a pasta do projeto e instale as dependências:
   ```bash
   cd atv_06_megasena
   npm install
   ```

3. Inicie o servidor do Expo:
   ```bash
   npm start
   ```

4. Abra o aplicativo:
   - Baixe o app **Expo Go** no seu celular (Android/iOS) e escaneie o QR Code no terminal.
   - Ou pressione `a` no terminal para rodar no emulador Android (se configurado).
   - Ou pressione `i` no terminal para rodar no simulador iOS (se configurado - apenas Mac).

## 📱 Estrutura de Telas

1. **Início (Home):** Instruções, regras do jogo e botão para iniciar a aposta.
2. **Aposta (Bet):** Volante de seleção de números, controles da Surpresinha e Teimosinha.
3. **Sorteio (Draw):** Tela de feedback visual simulando o momento do sorteio.
4. **Resultado (Result):** Exibição dos números sorteados, total de acertos e opção para prosseguir com os sorteios restantes da Teimosinha.
