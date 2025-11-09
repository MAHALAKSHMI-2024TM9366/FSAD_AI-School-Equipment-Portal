const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'your-secret-key'; // In production, use environment variable

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Serve Swagger UI at /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// In-memory database (replace with actual database in production)
let users = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@school.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    role: 'admin',
    name: 'Administrator'
  },
  {
    id: '2',
    username: 'student1',
    email: 'student1@school.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    role: 'student',
    name: 'John Doe'
  },
  {
    id: '3',
    username: 'teacher1',
    email: 'teacher1@school.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    role: 'staff',
    name: 'Jane Smith'
  }
];

let equipment = [
  {
    id: '1',
    name: 'Canon DSLR Camera',
    category: 'Camera',
    condition: 'Good',
    quantity: 3,
    available: 2,
    status: 'available',
    location: 'Storage Room A',
    description: 'Professional DSLR camera with lens kit'
  },
  {
    id: '2',
    name: 'Basketball Set',
    category: 'Sports Equipment',
    condition: 'Excellent',
    quantity: 5,
    available: 0,
    status: 'available',
    location: 'Sports Store',
    description: 'Complete basketball set with balls and pump'
  },
  {
    id: '3',
    name: 'Microscope',
    category: 'Science Equipment',
    condition: 'Good',
    quantity: 8,
    available: 6,
    status: 'available',
    location: 'Lab 1',
    description: 'Digital microscope for biology lab'
  },
  {
    id: '4',
    name: 'Guitar',
    category: 'Audio Equipment',
    condition: 'Good',
    quantity: 4,
    available: 3,
    status: 'available',
    location: 'Music Room',
    description: 'Acoustic guitar for music classes'
  },
  {
    id: '5',
    name: 'Projector',
    category: 'Projector',
    condition: 'Excellent',
    quantity: 6,
    available: 4,
    status: 'available',
    location: 'AV Room',
    description: 'HD projector for presentations'
  },
  {
    id: '6',
    name: 'Laptop',
    category: 'Laptop',
    condition: 'Good',
    quantity: 10,
    available: 8,
    status: 'available',
    location: 'IT Store',
    description: 'Dell Latitude laptop for student projects'
  }
];

let requests = [
  {
    id: '1',
    userId: '2',
    userName: 'John Doe',
    equipmentId: '1',
    equipmentName: 'Canon DSLR Camera',
    requestedAt: new Date('2024-01-15'),
    expectedReturnDate: new Date('2024-01-22'),
    status: 'approved',
    approvedBy: '1',
    approvedAt: new Date('2024-01-16'),
    returnDate: null,
    purpose: 'Photography project for art class'
  },
  {
    id: '2',
    userId: '2',
    userName: 'John Doe',
    equipmentId: '2',
    equipmentName: 'Basketball Set',
    requestedAt: new Date('2024-01-10'),
    expectedReturnDate: new Date('2024-01-25'),
    status: 'approved',
    approvedBy: '1',
    approvedAt: new Date('2024-01-10'),
    returnDate: null,
    purpose: 'Sports tournament preparation'
  },
  {
    id: '3',
    userId: '3',
    userName: 'Jane Smith',
    equipmentId: '2',
    equipmentName: 'Basketball Set',
    requestedAt: new Date('2024-01-12'),
    expectedReturnDate: new Date('2024-01-26'),
    status: 'approved',
    approvedBy: '1',
    approvedAt: new Date('2024-01-12'),
    returnDate: null,
    purpose: 'PE class activities'
  },
  {
    id: '4',
    userId: '2',
    userName: 'John Doe',
    equipmentId: '2',
    equipmentName: 'Basketball Set',
    requestedAt: new Date('2024-01-14'),
    expectedReturnDate: new Date('2024-01-28'),
    status: 'approved',
    approvedBy: '1',
    approvedAt: new Date('2024-01-14'),
    returnDate: null,
    purpose: 'Basketball club practice'
  },
  {
    id: '5',
    userId: '3',
    userName: 'Jane Smith',
    equipmentId: '2',
    equipmentName: 'Basketball Set',
    requestedAt: new Date('2024-01-16'),
    expectedReturnDate: new Date('2024-01-30'),
    status: 'approved',
    approvedBy: '1',
    approvedAt: new Date('2024-01-16'),
    returnDate: null,
    purpose: 'Inter-school competition'
  },
  {
    id: '6',
    userId: '2',
    userName: 'John Doe',
    equipmentId: '2',
    equipmentName: 'Basketball Set',
    requestedAt: new Date('2024-01-18'),
    expectedReturnDate: new Date('2024-02-01'),
    status: 'approved',
    approvedBy: '1',
    approvedAt: new Date('2024-01-18'),
    returnDate: null,
    purpose: 'Training camp preparation'
  }
];

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Auth Routes
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const user = users.find(u => u.username === username || u.email === username);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        name: user.name
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password, role, name } = req.body;
    
    // Check if user exists
    const existingUser = users.find(u => u.username === username || u.email === email);
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create new user
    const newUser = {
      id: uuidv4(),
      username,
      email,
      password: hashedPassword,
      role: role || 'student',
      name
    };
    
    users.push(newUser);

    const token = jwt.sign(
      { id: newUser.id, username: newUser.username, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      token,
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        name: newUser.name
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Equipment Routes
app.get('/api/equipment', authenticateToken, (req, res) => {
  const { category, search, available } = req.query;
  let filteredEquipment = [...equipment];

  if (category) {
    filteredEquipment = filteredEquipment.filter(item => 
      item.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (search) {
    filteredEquipment = filteredEquipment.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (available === 'true') {
    filteredEquipment = filteredEquipment.filter(item => item.available > 0);
  }

  res.json(filteredEquipment);
});

app.get('/api/equipment/:id', authenticateToken, (req, res) => {
  const item = equipment.find(e => e.id === req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'Equipment not found' });
  }
  res.json(item);
});

app.post('/api/equipment', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  const { name, category, condition, quantity, description } = req.body;
  
  const newEquipment = {
    id: uuidv4(),
    name,
    category,
    condition,
    quantity: parseInt(quantity),
    available: parseInt(quantity),
    description
  };

  equipment.push(newEquipment);
  res.status(201).json(newEquipment);
});

app.put('/api/equipment/:id', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  const index = equipment.findIndex(e => e.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Equipment not found' });
  }

  const { name, category, condition, quantity, description } = req.body;
  const currentItem = equipment[index];
  
  equipment[index] = {
    ...currentItem,
    name: name || currentItem.name,
    category: category || currentItem.category,
    condition: condition || currentItem.condition,
    quantity: quantity !== undefined ? parseInt(quantity) : currentItem.quantity,
    available: quantity !== undefined ? 
      Math.max(0, parseInt(quantity) - (currentItem.quantity - currentItem.available)) : 
      currentItem.available,
    description: description || currentItem.description
  };

  res.json(equipment[index]);
});

app.delete('/api/equipment/:id', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  const index = equipment.findIndex(e => e.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Equipment not found' });
  }

  equipment.splice(index, 1);
  res.json({ message: 'Equipment deleted successfully' });
});

// Request Routes
app.get('/api/requests', authenticateToken, (req, res) => {
  let filteredRequests = [...requests];
  
  if (req.user.role === 'student') {
    filteredRequests = filteredRequests.filter(r => r.userId === req.user.id);
  }

  // Add equipment and user details
  filteredRequests = filteredRequests.map(request => {
    const equipmentItem = equipment.find(e => e.id === request.equipmentId);
    const user = users.find(u => u.id === request.userId);
    return {
      ...request,
      equipmentDetails: equipmentItem,
      userDetails: user ? { name: user.name, email: user.email } : null
    };
  });

  res.json(filteredRequests);
});

app.post('/api/requests', authenticateToken, (req, res) => {
  const { equipmentId, dueDate, purpose } = req.body;
  
  const equipmentItem = equipment.find(e => e.id === equipmentId);
  if (!equipmentItem) {
    return res.status(404).json({ error: 'Equipment not found' });
  }

  if (equipmentItem.available <= 0) {
    return res.status(400).json({ error: 'Equipment not available' });
  }

  // Check for conflicting requests
  const conflictingRequest = requests.find(r => 
    r.equipmentId === equipmentId && 
    r.status === 'approved' &&
    !r.returnDate &&
    new Date(dueDate) >= new Date(r.requestDate) &&
    new Date() <= new Date(r.dueDate)
  );

  if (conflictingRequest) {
    return res.status(400).json({ error: 'Equipment already booked for this period' });
  }

  const user = users.find(u => u.id === req.user.id);
  const newRequest = {
    id: uuidv4(),
    userId: req.user.id,
    userName: user.name,
    equipmentId,
    equipmentName: equipmentItem.name,
    requestedAt: new Date(),
    expectedReturnDate: new Date(dueDate),
    status: 'pending',
    purpose,
    approvedBy: null,
    approvedAt: null,
    returnDate: null
  };

  requests.push(newRequest);
  res.status(201).json(newRequest);
});

app.put('/api/requests/:id/approve', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'staff') {
    return res.status(403).json({ error: 'Admin or staff access required' });
  }

  const request = requests.find(r => r.id === req.params.id);
  if (!request) {
    return res.status(404).json({ error: 'Request not found' });
  }

  if (request.status !== 'pending') {
    return res.status(400).json({ error: 'Request already processed' });
  }

  const equipmentItem = equipment.find(e => e.id === request.equipmentId);
  if (equipmentItem.available <= 0) {
    return res.status(400).json({ error: 'Equipment no longer available' });
  }

  request.status = 'approved';
  request.approvedBy = req.user.id;
  request.approvedDate = new Date();
  
  // Decrease available quantity
  equipmentItem.available -= 1;

  res.json(request);
});

app.put('/api/requests/:id/reject', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'staff') {
    return res.status(403).json({ error: 'Admin or staff access required' });
  }

  const request = requests.find(r => r.id === req.params.id);
  if (!request) {
    return res.status(404).json({ error: 'Request not found' });
  }

  if (request.status !== 'pending') {
    return res.status(400).json({ error: 'Request already processed' });
  }

  request.status = 'rejected';
  request.approvedBy = req.user.id;
  request.approvedDate = new Date();

  res.json(request);
});

app.put('/api/requests/:id/return', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'staff') {
    return res.status(403).json({ error: 'Admin or staff access required' });
  }

  const request = requests.find(r => r.id === req.params.id);
  if (!request) {
    return res.status(404).json({ error: 'Request not found' });
  }

  if (request.status !== 'approved' || request.returnDate) {
    return res.status(400).json({ error: 'Invalid request state for return' });
  }

  request.returnDate = new Date();
  request.status = 'returned';
  
  // Increase available quantity
  const equipmentItem = equipment.find(e => e.id === request.equipmentId);
  equipmentItem.available += 1;

  res.json(request);
});

// User Routes
app.get('/api/users', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin' && req.user.role !== 'staff') {
    return res.status(403).json({ error: 'Admin or staff access required' });
  }

  const userList = users.map(user => ({
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    name: user.name,
    createdAt: user.createdAt || new Date('2024-01-01') // fallback for existing users
  }));

  res.json(userList);
});

app.post('/api/users', authenticateToken, async (req, res) => {
  try {
    const { username, email, password, role, name } = req.body;
    
    // Role-based restrictions
    if (req.user.role === 'staff' && role !== 'student') {
      return res.status(403).json({ error: 'Staff can only create student accounts' });
    }
    
    if (req.user.role !== 'admin' && req.user.role !== 'staff') {
      return res.status(403).json({ error: 'Admin or staff access required' });
    }
    
    // Validate role
    const allowedRoles = req.user.role === 'admin' ? ['admin', 'staff', 'student'] : ['student'];
    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ error: 'Invalid role for your permission level' });
    }
    
    // Check if user exists
    const existingUser = users.find(u => u.username === username || u.email === email);
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create new user
    const newUser = {
      id: uuidv4(),
      username,
      email,
      password: hashedPassword,
      role,
      name,
      createdAt: new Date(),
      createdBy: req.user.id
    };
    
    users.push(newUser);

    // Return user without password
    const { password: _, ...userResponse } = newUser;
    res.status(201).json(userResponse);
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/users/:id', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.role !== 'staff') {
      return res.status(403).json({ error: 'Admin or staff access required' });
    }

    const userId = req.params.id;
    const { name, email, role, password } = req.body;
    
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
      return res.status(404).json({ error: 'User not found' });
    }

    const currentUser = users[userIndex];
    
    // Role-based restrictions for updates
    if (req.user.role === 'staff') {
      if (currentUser.role !== 'student' || (role && role !== 'student')) {
        return res.status(403).json({ error: 'Staff can only modify student accounts' });
      }
    }

    // Update user data
    if (name) currentUser.name = name;
    if (email) currentUser.email = email;
    if (role && req.user.role === 'admin') currentUser.role = role;
    if (password) {
      currentUser.password = await bcrypt.hash(password, 10);
    }
    
    currentUser.updatedAt = new Date();
    currentUser.updatedBy = req.user.id;

    // Return user without password
    const { password: _, ...userResponse } = currentUser;
    res.json(userResponse);
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/users/:id', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  const userId = req.params.id;
  
  // Prevent admin from deleting themselves
  if (userId === req.user.id) {
    return res.status(400).json({ error: 'Cannot delete your own account' });
  }

  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  users.splice(userIndex, 1);
  res.json({ message: 'User deleted successfully' });
});

// Analytics Routes
app.get('/api/analytics/dashboard', authenticateToken, (req, res) => {
  const totalEquipment = equipment.length;
  const availableEquipment = equipment.reduce((sum, item) => sum + item.available, 0);
  const totalRequests = requests.length;
  const pendingApprovals = requests.filter(r => r.status === 'pending').length;
  const activeLoans = requests.filter(r => 
    r.status === 'approved' && 
    !r.returnDate
  ).length;
  const overdueCount = requests.filter(r => 
    r.status === 'approved' && 
    !r.returnDate && 
    new Date() > new Date(r.expectedReturnDate)
  ).length;

  // For students, return limited data
  if (req.user.role === 'student') {
    return res.json({
      totalEquipment,
      availableEquipment,
      activeLoans: requests.filter(r => 
        r.userId === req.user.id && 
        r.status === 'approved' && 
        !r.returnDate
      ).length,
      overdueCount: requests.filter(r => 
        r.userId === req.user.id &&
        r.status === 'approved' && 
        !r.returnDate && 
        new Date() > new Date(r.expectedReturnDate)
      ).length,
      pendingApprovals: 0 // Students don't see this
    });
  }

  // For staff and admin, return full data
  const categoryStats = equipment.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const recentActivity = requests
    .sort((a, b) => new Date(b.requestDate || b.requestedAt) - new Date(a.requestDate || a.requestedAt))
    .slice(0, 5);

  res.json({
    totalEquipment,
    availableEquipment,
    totalRequests,
    pendingApprovals,
    activeLoans,
    overdueCount,
    categoryStats,
    recentActivity
  });
});

// Get overdue items
app.get('/api/overdue', authenticateToken, (req, res) => {
  const overdueRequests = requests.filter(r => 
    r.status === 'approved' && 
    !r.returnDate && 
    new Date() > new Date(r.expectedReturnDate)
  ).map(request => {
    const equipmentItem = equipment.find(e => e.id === request.equipmentId);
    const user = users.find(u => u.id === request.userId);
    const daysOverdue = Math.floor((new Date() - new Date(request.expectedReturnDate)) / (1000 * 60 * 60 * 24));
    
    return {
      ...request,
      equipmentDetails: equipmentItem,
      userDetails: user ? { name: user.name, email: user.email } : null,
      daysOverdue,
      dueDate: request.expectedReturnDate // Add this for frontend compatibility
    };
  });

  res.json(overdueRequests);
});

// Simple AI recommendations endpoint (PoC)
// Returns top-N most requested/borrowed equipment. For students, excludes items they've already requested.
app.get('/api/ai/recommendations', authenticateToken, (req, res) => {
  const limit = parseInt(req.query.limit) || 5;

  // Count requests per equipmentId (consider approved and returned/ongoing/pending)
  const counts = requests.reduce((acc, r) => {
    acc[r.equipmentId] = (acc[r.equipmentId] || 0) + 1;
    return acc;
  }, {});

  // Build list of equipment with score
  let list = Object.keys(counts).map(eid => {
    const item = equipment.find(e => e.id === eid);
    return item ? { equipment: item, score: counts[eid] } : null;
  }).filter(Boolean);

  // If student, exclude equipment they've already requested
  if (req.user.role === 'student') {
    const requestedByUser = new Set(requests.filter(r => r.userId === req.user.id).map(r => r.equipmentId));
    list = list.filter(l => !requestedByUser.has(l.equipment.id));
  }

  // Sort by score desc and return top N
  list.sort((a, b) => b.score - a.score);
  const result = list.slice(0, limit).map(l => ({ ...l }));

  res.json(result);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'School Equipment Lending Portal API is running' });
});

// Start server when run directly
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

// Export app for testing
module.exports = app;
