# Allegro Summer Camp Registration Web App

This is a complete, full-stack Next.js application built specifically to digitize the St. Michael the Archangel's Allegro Summer Camp registration process, complete with a MySQL integration backing all registration fields.

## Tech Stack
- Frontend & Backend: Next.js 16 (App Router)
- Database: MySQL
- ORM: Prisma (v6)

## Getting Started (Local Development)

1. **Install Dependencies**
   ```bash
   npm install
   ```
2. **Configure Database**
   Open `.env` and set `DB_USERNAME` and `DB_PASSWORD` to your local MySQL credentials. The default `DATABASE_URL` uses the generic localhost `summercamp` string mappings locally:
   `mysql://root:password@localhost:3306/summercamp`

3. **Initialize Database**
   By executing this command, Prisma will create the tables according to `prisma/schema.prisma` inside your local MySQL server:
   ```bash
   npx prisma db push
   ```
   *(Note: Ensure your MySQL service is running and you have manually created the `summercamp` empty database first: `CREATE DATABASE summercamp;`)*

4. **Run the Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to launch the registration form.

---

## Step-by-Step Deployment Instructions

Below are instructions to deploy this application reliably using a standard Ubuntu Linux Virtual Private Server (VPS) via **PM2** (Node process manager) and **Nginx**.

### Phase 1: Server and Database Preparation (Oracle Cloud)
1. **Provision an OCI Instance**: 
   - Log into your Oracle Cloud Console.
   - Go to **Instances -> Create Instance**.
   - Select the **"Always Free"** eligible shape (either AMD Micro or the ARM Ampere A1 Compute).
   - Change the image to **Ubuntu** (22.04 or 24.04).
   - Save your generated SSH keys!
   - Under **Networking**, ensure a public IP is assigned.
   - Wait for the instance to start, then connect via SSH: `ssh -i <your-key.key> ubuntu@<Public-IP>`
   - *Important:* Open ports 80 and 443 in the OCI Virtual Cloud Network (VCN) "Security Lists" AND the instance's internal firewall (`sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 80 -j ACCEPT` and then save).
2. **Install Node.js**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```
3. **Install MySQL Server**:
   ```bash
   sudo apt update
   sudo apt install mysql-server
   sudo mysql_secure_installation
   ```
4. **Create the Production Database**:
   Login to MySQL using your terminal (`sudo mysql -u root -p`) and create a database and user:
   ```sql
   CREATE DATABASE summercamp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   CREATE USER 'summercamp_user'@'localhost' IDENTIFIED BY 'StrongPassword123!';
   GRANT ALL PRIVILEGES ON summercamp.* TO 'summercamp_user'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;
   ```

### Phase 2: App Installation & Build
1. **Clone/Copy Project**: Move your finalized source code into `/var/www/summercamp`.
   ```bash
   mkdir -p /var/www/summercamp
   # [Use SCP/Git to populate the directory with your project code]
   cd /var/www/summercamp
   ```
2. **Install Production NPM packages**:
   ```bash
   npm install
   ```
3. **Configure Environment Variables**:
   Create a `.env` file in the production repository:
   ```env
   DB_USERNAME="summercamp_user"
   DB_PASSWORD="StrongPassword123!"
   DATABASE_URL="mysql://${DB_USERNAME}:${DB_PASSWORD}@localhost:3306/summercamp"
   ```
4. **Deploy Database Schema**:
   Run Prisma against your production DB.
   ```bash
   npx prisma generate
   npx prisma migrate deploy # For strict production
   # Or use `npx prisma db push` if you simply want to construct the DDLs instantly.
   ```
5. **Build the Production Application bundle**:
   ```bash
   npm run build
   ```

### Phase 3: Daemonizing and Routing
1. **Install PM2**: PM2 ensures your Next.js app stays active.
   ```bash
   sudo npm install -g pm2
   pm2 start npm --name "summercamp-app" -- run start
   pm2 startup
   pm2 save
   ```
2. **Configure NGINX (Reverse Proxy)**:
   This routes standard Port 80 (HTTP) or 443 (HTTPS/SSL) traffic into the Next app operating at Port 3000.
   ```bash
   sudo apt install nginx
   ```
   Create a new file `/etc/nginx/sites-available/summercamp`:
   ```nginx
   server {
       listen 80;
       server_name summercamp.yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
3. **Enable Nginx Configuration**:
   ```bash
   sudo ln -s /etc/nginx/sites-available/summercamp /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

The application will now be deployed successfully, securely running on the backend database matching the MySQL DDL previously rendered in this project.
