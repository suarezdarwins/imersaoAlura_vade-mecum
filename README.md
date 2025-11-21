# Alura_vade-mecum | Catálogo Farmacêutico Expandido por IA Gemini

## 🇧🇷 Vade-Mécum Farmacêutico (Português)

### ✨ Visão Geral do Projeto

Este projeto é um **Vade-Mécum Farmacêutico Interativo** para a pesquisa rápida e eficiente de medicamentos por nome comercial ou princípio ativo. O diferencial é a utilização da **Gemini API** para a expansão contínua da base de dados (`data.json`).

O catálogo possui um recurso de **cards colapsáveis** que mostram um resumo da medicação e, ao serem clicados, exibem detalhes completos (indicações, posologia, contraindicações e link oficial da bula da ANVISA).

### ⚙️ Como a IA Gemini Foi Utilizada

A base de dados foi expandida através de um script Node.js (não incluído neste repositório) que utiliza o modelo **Gemini 2.5 Flash**.

* **Geração Estruturada:** A IA recebeu um schema JSON rígido para garantir que os dados de cada medicamento (nome, princípio ativo, dosagem, etc.) fossem formatados perfeitamente para uso no frontend.
* **Aumento de Dados (RAG-like):** A cada execução, o script solicitava à IA a criação de novas entradas que fossem únicas e não repetidas, aumentando a riqueza e diversidade do catálogo.

### 📂 Arquivos Deste Repositório

| Arquivo | Função |
| :--- | :--- |
| `index.html` | Estrutura principal da página web (frontend). |
| `style.css` | Estilização e layout responsivo. |
| `script.js` | Lógica de busca e o comportamento de **expansão/colapso** dos cards (Vanilla JS). |
| `data.json` | Base de dados principal dos medicamentos, expandida pela IA Gemini. |

---

## 🇪🇸 Vademécum Farmacológico (Español)

### ✨ Resumen del Proyecto

Este proyecto es un **Vademécum Farmacológico Interactivo** que permite la búsqueda rápida y eficiente de medicamentos por nombre comercial o principio activo. El punto central del proyecto es el uso de la **API Gemini** para la expansión continua de la base de datos (`data.json`).

El catálogo implementa **tarjetas colapsables** que muestran un resumen del medicamento y, al hacer clic, despliegan los detalles completos (indicaciones, dosificación, contraindicaciones y enlace oficial a la ficha técnica/prospecto de la ANVISA).

### ⚙️ ¿Cómo se Usó la IA Gemini?

La base de datos del catálogo se expandió utilizando un script de Node.js (no incluido en este repositorio) que invoca al modelo **Gemini 2.5 Flash**.

* **Generación Estructurada:** Se proporcionó a la IA un esquema JSON estricto, indicándole que generara nuevos medicamentos, asegurando que los datos estuvieran perfectamente formateados para la aplicación web.
* **Aumento de Datos (RAG-like):** En cada ejecución, el script enviaba a la IA los medicamentos ya existentes, solicitando la creación de nuevas entradas únicas y no repetidas, garantizando la riqueza y diversidad del catálogo.

### 📂 Archivos de Este Repositorio

| Archivo | Función |
| :--- | :--- |
| `index.html` | Estructura principal de la página web (frontend). |
| `style.css` | Estilos y diseño responsivo. |
| `script.js` | Lógica de búsqueda y el comportamiento de **expansión/colapso** de las tarjetas (Vanilla JS). |
| `data.json` | Base de datos principal de medicamentos, expandida por la IA Gemini. |
