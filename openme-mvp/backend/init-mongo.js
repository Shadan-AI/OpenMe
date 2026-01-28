// OpenMe MongoDB Initialization

// Create documents collection with text index
db = db.getSiblingDB('openme');

db.createCollection('documents');

// Create text index for full-text search
db.documents.createIndex({
  title: 'text',
  content: 'text',
  'metadata.tags': 'text'
});

// Create indexes for common queries
db.documents.createIndex({ user_id: 1, source_type: 1 });
db.documents.createIndex({ user_id: 1, 'metadata.created_at': -1 });
db.documents.createIndex({ 'metadata.notion_id': 1 }, { unique: true, sparse: true });
db.documents.createIndex({ 'metadata.github_repo_id': 1 }, { unique: true, sparse: true });
db.documents.createIndex({ 'metadata.email_id': 1 }, { unique: true, sparse: true });
db.documents.createIndex({ 'metadata.feishu_id': 1 }, { unique: true, sparse: true });
db.documents.createIndex({ 'metadata.dingtalk_id': 1 }, { unique: true, sparse: true });
db.documents.createIndex({ 'metadata.wecom_id': 1 }, { unique: true, sparse: true });
db.documents.createIndex({ 'metadata.baidupan_id': 1 }, { unique: true, sparse: true });

print('MongoDB initialized successfully');
