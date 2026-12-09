# Image de base épinglée (Node.js >= 22.13 requis pour node:sqlite)
FROM node:22.14.0-alpine

WORKDIR /app

# Copier uniquement les fichiers nécessaires à l'exécution
COPY package.json ./
COPY db.js serveur.js ./
COPY vulnerable ./vulnerable

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3001

# Exécution avec un utilisateur non privilégié (bonnes pratiques conteneur)
USER node

EXPOSE 3001

CMD ["node", "serveur.js"]
