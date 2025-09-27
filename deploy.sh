#!/bin/bash

# === Configuration ===
SERVER_USER="half"
SERVER_HOST="halfc.sa"
REMOTE_PATH="/home/half/apps/web"
ARCHIVE_NAME="web_build.tar.gz"

# === Step 1: Build Project ===
echo "🚀 Building project..."
npm install || { echo "❌ npm install failed"; exit 1; }
npm run build || { echo "❌ Build failed"; exit 1; }

# === Step 2: Compress the build ===
echo "📦 Compressing build..."
tar -czf $ARCHIVE_NAME -C . build_panel 

# === Step 3: Upload the archive ===
echo "🚚 Uploading $ARCHIVE_NAME to $SERVER_HOST..."
scp $ARCHIVE_NAME $SERVER_USER@$SERVER_HOST:/tmp/

# === Step 4: Deploy on server ===
echo "🔧 Deploying on remote server..."
ssh $SERVER_USER@$SERVER_HOST << EOF
  set -e
  echo "🧹 Cleaning old deployment..."
  rm -rf $REMOTE_PATH/*
  echo "📂 Extracting new build..."
  tar -xzf /tmp/$ARCHIVE_NAME -C /tmp/
  mv /tmp/build_panel/* $REMOTE_PATH/
  rm -rf /tmp/build_panel /tmp/$ARCHIVE_NAME
  echo "✅ Deployment done on server."
EOF

# === Step 5: Clean up locally ===
rm $ARCHIVE_NAME
echo "🧼 Cleaned up local archive."

echo "🎉 Deployment completed successfully!"
