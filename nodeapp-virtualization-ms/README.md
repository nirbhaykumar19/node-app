# Node.js Demo Application for Virtualization

A simple Node.js application demonstrating microservices architecture with PostgreSQL database connectivity.

## Features

- Express.js web server
- PostgreSQL database integration
- Health check endpoint
- Hit counter tracking
- Environment-based configuration

## Prerequisites

- Node.js 14.x or higher
- PostgreSQL 12.x or higher
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd my-nodejs-app
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
copy .env.example .env
```

Edit `.env` with your specific configuration values.

## Environment Configuration

### App Configuration
- `PORT`: Application port (default: 8080)
- `APP_NAME`: Application instance name (e.g., app1, app2)

### PostgreSQL Configuration
- `DB_HOST`: Database host IP (e.g., 192.168.30.20)
- `DB_PORT`: Database port (default: 5432)
- `DB_NAME`: Database name (default: appdb)
- `DB_USER`: Database user (default: appuser)
- `DB_PASS`: Database password

### Optional Tuning
- `DB_POOL_MAX`: Maximum pool connections (default: 10)
- `DB_CONN_TIMEOUT_MS`: Connection timeout in milliseconds (default: 5000)
- `DB_IDLE_TIMEOUT_MS`: Idle timeout in milliseconds (default: 30000)

## Database Setup

### Initialize Database

Run the SQL init script on your PostgreSQL server (db-vm):

```bash
psql -h 192.168.30.20 -U postgres -d appdb -f db/init.sql
```

Or manually execute the SQL commands:

```sql
-- Create hits table
CREATE TABLE IF NOT EXISTS hits (
  id SERIAL PRIMARY KEY,
  app_name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Grant permissions to appuser
GRANT USAGE ON SCHEMA public TO appuser;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE hits TO appuser;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO appuser;
```

## Running the Application

### Development Mode
```bash
npm start
```

### Production Mode
```bash
NODE_ENV=production npm start
```

## API Endpoints

### Health Check
```
GET /health
```

Returns application health status and database connectivity.

**Response:**
```json
{
  "status": "healthy",
  "database": "connected",
  "timestamp": "2026-02-01T12:00:00.000Z"
}
```

### Root Endpoint
```
GET /
```

Records a hit and returns application information.

**Response:**
```json
{
  "message": "Hello from app1",
  "hits": 42,
  "timestamp": "2026-02-01T12:00:00.000Z"
}
```

## Project Structure

```
my-nodejs-app/
├── db/
│   └── init.sql          # Database initialization script
├── src/
│   ├── config/
│   │   └── database.js   # Database configuration
│   ├── routes/
│   │   ├── health.js     # Health check route
│   │   └── index.js      # Main application routes
│   └── index.js          # Application entry point
├── .env.example          # Example environment variables
├── package.json          # Node.js dependencies
└── README.md            # This file
```

## Troubleshooting

### Database Connection Issues

1. Verify PostgreSQL is running:
```bash
systemctl status postgresql
```

2. Check network connectivity:
```bash
ping 192.168.30.20
telnet 192.168.30.20 5432
```

3. Verify database credentials and permissions

### Application Won't Start

1. Check if port is already in use:
```bash
netstat -ano | findstr :8080
```

2. Verify all environment variables are set correctly

3. Check application logs for specific errors

## License

MIT

## Support

For issues and questions, please open an issue in the repository.