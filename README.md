# 🎓 metafacul

> Uma breve e impactante descrição do objetivo do metafacul (Ex: Uma plataforma inteligente para gestão de jornada acadêmica e otimização de estudos universitários).

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído utilizando uma arquitetura moderna e robusta, dividida em camadas:

### **Backend**
* **Java** (Linguagem robusta e fortemente tipada)
* **Spring Boot** (Ecossistema para criação de APIs REST eficientes)
* **PostgreSQL** (Banco de dados relacional de alta performance para persistência de dados)

### **Frontend**
* **TypeScript** (Garante segurança e tipagem no desenvolvimento client-side)
* **HTML5 & CSS3** (Estruturação e estilização da interface e da Landing Page inicial)

---

## 🎯 Funcionalidades Atuais
- [x] **Landing Page Inicial:** Apresentação da plataforma e captura de leads/interesse.
- [ ] **Autenticação:** Login e registro seguro de usuários (em desenvolvimento).
- [ ] **Dashboard:** Painel principal para o usuário (em desenvolvimento).

---

## 📐 Arquitetura do Projeto

O projeto segue o modelo de separação de responsabilidades (Client/Server):

```text
 ┌─────────────────┐       Requisições HTTP       ┌─────────────────┐
 │    FRONTEND     │ ───────────────────────────> │     BACKEND     │
 │ (TypeScript/UI) │ <─────────────────────────── │  (Spring Boot)  │
 └─────────────────┘         Respostas JSON       └─────────────────┘
                                                           │
                                                           │ Persistência
                                                           ▼
                                                  ┌─────────────────┐
                                                  │ BANCO DE DADOS  │
                                                  │  (PostgreSQL)   │
                                                  └─────────────────┘
