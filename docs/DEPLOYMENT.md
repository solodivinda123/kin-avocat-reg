# Guide de Déploiement

Ce guide vous accompagne dans le déploiement de la plateforme Barreau de Kinshasa.

## 🚀 Options de Déploiement

### 1. Déploiement Local (Développement)

#### Prérequis
- Python 3.7+ ou Node.js 14+
- Navigateur web moderne

#### Étapes
```bash
# Option 1: Avec Python
python -m http.server 8000

# Option 2: Avec Node.js
npx serve -s . -p 8000

# Option 3: Avec PHP
php -S localhost:8000
```

Accédez à `http://localhost:8000`

### 2. Déploiement sur GitHub Pages

#### Configuration Automatique
1. Allez dans les **Settings** de votre repository
2. Section **Pages**
3. Source: **Deploy from a branch**
4. Branch: **main**
5. Folder: **/** (root)

#### Configuration Manuelle
```bash
# Créer une branche gh-pages
git checkout -b gh-pages

# Pousser la branche
git push origin gh-pages

# Configurer GitHub Pages pour utiliser gh-pages
```

### 3. Déploiement sur Netlify

#### Méthode Drag & Drop
1. Allez sur [netlify.com](https://netlify.com)
2. Glissez-déposez votre dossier de projet
3. Votre site est déployé automatiquement

#### Méthode Git
1. Connectez votre repository GitHub
2. Configurez les paramètres de build :
   - Build command: `echo "No build required"`
   - Publish directory: `.`

### 4. Déploiement sur Vercel

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel

# Ou connecter votre repository GitHub
```

### 5. Déploiement sur un Serveur Web

#### Apache
```apache
# .htaccess
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ index.html [L]

# Headers de sécurité
Header always set X-Content-Type-Options nosniff
Header always set X-Frame-Options DENY
Header always set X-XSS-Protection "1; mode=block"
```

#### Nginx
```nginx
server {
    listen 80;
    server_name votre-domaine.com;
    root /var/www/barreau-kinshasa;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Headers de sécurité
    add_header X-Content-Type-Options nosniff;
    add_header X-Frame-Options DENY;
    add_header X-XSS-Protection "1; mode=block";
}
```

## 🔧 Configuration Avancée

### Variables d'Environnement

Créez un fichier `.env` pour la production :

```env
# Configuration de base
NODE_ENV=production
PORT=8000

# Configuration des API (si applicable)
API_URL=https://api.barreau-kinshasa.cd
PAYMENT_API_URL=https://payment.barreau-kinshasa.cd

# Configuration de sécurité
CORS_ORIGIN=https://barreau-kinshasa.cd
```

### Optimisation des Performances

#### Compression Gzip
```nginx
# Nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
```

#### Cache des Ressources Statiques
```nginx
# Cache pour les fichiers statiques
location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### Sécurité

#### Headers de Sécurité
```html
<!-- Dans le head de vos fichiers HTML -->
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com;">
<meta http-equiv="X-Content-Type-Options" content="nosniff">
<meta http-equiv="X-Frame-Options" content="DENY">
<meta http-equiv="X-XSS-Protection" content="1; mode=block">
```

#### HTTPS
```bash
# Obtenir un certificat SSL gratuit avec Let's Encrypt
sudo certbot --nginx -d votre-domaine.com
```

## 📊 Monitoring et Analytics

### Google Analytics
```html
<!-- Ajouter dans le head de index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Monitoring des Erreurs
```html
<!-- Sentry pour le monitoring des erreurs -->
<script src="https://browser.sentry-cdn.com/7.x.x/bundle.min.js" integrity="sha384-..." crossorigin="anonymous"></script>
<script>
  Sentry.init({
    dsn: "VOTRE_DSN_SENTRY",
    environment: "production"
  });
</script>
```

## 🔄 Déploiement Continu (CI/CD)

### GitHub Actions
Le fichier `.github/workflows/ci.yml` est déjà configuré pour :
- Validation automatique du code
- Tests de compatibilité navigateur
- Tests de responsivité
- Audit de sécurité
- Déploiement automatique

### Déclenchement Manuel
```bash
# Déclencher un déploiement manuel
gh workflow run ci.yml
```

## 🚨 Troubleshooting

### Problèmes Courants

#### Erreur 404 sur les routes
```nginx
# Solution pour les Single Page Applications
location / {
    try_files $uri $uri/ /index.html;
}
```

#### Problèmes de CORS
```nginx
# Ajouter les headers CORS
add_header Access-Control-Allow-Origin "*";
add_header Access-Control-Allow-Methods "GET, POST, OPTIONS";
add_header Access-Control-Allow-Headers "DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range";
```

#### Problèmes de Performance
```bash
# Vérifier la compression
curl -H "Accept-Encoding: gzip" -I https://votre-site.com

# Vérifier les headers de cache
curl -I https://votre-site.com/styles.css
```

### Logs et Debugging

#### Nginx
```bash
# Voir les logs d'erreur
sudo tail -f /var/log/nginx/error.log

# Voir les logs d'accès
sudo tail -f /var/log/nginx/access.log
```

#### Apache
```bash
# Voir les logs d'erreur
sudo tail -f /var/log/apache2/error.log

# Voir les logs d'accès
sudo tail -f /var/log/apache2/access.log
```

## 📈 Métriques de Performance

### Outils de Test
```bash
# Lighthouse CLI
npm install -g lighthouse
lighthouse https://votre-site.com --output=json

# PageSpeed Insights
curl "https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https://votre-site.com&key=VOTRE_API_KEY"
```

### Métriques à Surveiller
- **First Contentful Paint (FCP)** : < 1.8s
- **Largest Contentful Paint (LCP)** : < 2.5s
- **Cumulative Layout Shift (CLS)** : < 0.1
- **First Input Delay (FID)** : < 100ms

## 🔒 Sécurité en Production

### Checklist de Sécurité
- [ ] HTTPS activé
- [ ] Headers de sécurité configurés
- [ ] CSP configuré
- [ ] Certificat SSL valide
- [ ] Backups configurés
- [ ] Monitoring activé
- [ ] Logs sécurisés
- [ ] Accès SSH sécurisé

### Audit de Sécurité
```bash
# Vérifier les vulnérabilités
npm audit

# Scanner de sécurité
npx snyk test

# Test de pénétration basique
npx security-audit
```

---

**Pour toute question concernant le déploiement, contactez l'équipe de développement.**
