import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardHeader,
  CardContent,
  Typography,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  IconButton,
  Chip,
  Alert,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

const MoreFeatures: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogType, setDialogType] = useState<'voucher' | 'expense'>('voucher');

  // Vouchers data
  const [vouchers, setVouchers] = useState([
    { id: 1, code: 'SUMMER20', type: 'percentage', value: 20, maxUsage: 50, used: 12, active: true },
    { id: 2, code: 'WELCOME', type: 'fixed', value: 5000, maxUsage: 100, used: 45, active: true },
  ]);

  // Expenses data
  const [expenses, setExpenses] = useState([
    { id: 1, description: 'Equipment Purchase', amount: 15000, category: 'Equipment', date: '2024-02-20' },
    { id: 2, description: 'Studio Rent', amount: 25000, category: 'Rent', date: '2024-02-15' },
    { id: 3, description: 'Marketing Campaign', amount: 10000, category: 'Marketing', date: '2024-02-10' },
  ]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleOpenDialog = (type: 'voucher' | 'expense') => {
    setDialogType(type);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleDeleteVoucher = (id: number) => {
    setVouchers(vouchers.filter(v => v.id !== id));
  };

  const handleDeleteExpense = (id: number) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
          More Features
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Manage vouchers, expenses, and additional business tools
        </Typography>
      </Box>

      <Card>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="Vouchers & Discounts" />
          <Tab label="Expenses" />
          <Tab label="Price List" />
        </Tabs>

        {/* Vouchers Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Voucher Codes
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog('voucher')}
              sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
            >
              Create Voucher
            </Button>
          </Box>

          {vouchers.length === 0 ? (
            <Alert severity="info">No vouchers created yet. Create one to offer discounts to your clients.</Alert>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                    <TableCell sx={{ fontWeight: 'bold' }}>Code</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Discount</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Max Usage</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Used</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }} align="right">
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {vouchers.map((voucher) => (
                    <TableRow key={voucher.id} hover>
                      <TableCell sx={{ fontWeight: 500 }}>{voucher.code}</TableCell>
                      <TableCell>
                        {voucher.type === 'percentage'
                          ? `${voucher.value}%`
                          : `₹${voucher.value.toLocaleString()}`}
                      </TableCell>
                      <TableCell>{voucher.maxUsage}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {voucher.used}
                          <Box
                            sx={{
                              width: 40,
                              height: 6,
                              backgroundColor: '#e0e0e0',
                              borderRadius: 3,
                            }}
                          >
                            <Box
                              sx={{
                                width: `${(voucher.used / voucher.maxUsage) * 100}%`,
                                height: '100%',
                                backgroundColor: '#667eea',
                                borderRadius: 3,
                              }}
                            />
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={voucher.active ? 'Active' : 'Inactive'}
                          color={voucher.active ? 'success' : 'default'}
                          size="small"
                        />
                      </TableCell>
                      <TableCell align="right">
                        <IconButton size="small" color="primary">
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDeleteVoucher(voucher.id)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </TabPanel>

        {/* Expenses Tab */}
        <TabPanel value={tabValue} index={1}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Business Expenses
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog('expense')}
              sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
            >
              Add Expense
            </Button>
          </Box>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" variant="body2">
                    Total Expenses
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#667eea' }}>
                    ₹{expenses.reduce((sum, e) => sum + e.amount, 0).toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography color="textSecondary" variant="body2">
                    This Month
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#764ba2' }}>
                    ₹{expenses.slice(0, 2).reduce((sum, e) => sum + e.amount, 0).toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {expenses.length === 0 ? (
            <Alert severity="info">No expenses recorded yet. Start tracking your business expenses.</Alert>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                    <TableCell sx={{ fontWeight: 'bold' }}>Description</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Amount</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }} align="right">
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {expenses.map((expense) => (
                    <TableRow key={expense.id} hover>
                      <TableCell sx={{ fontWeight: 500 }}>{expense.description}</TableCell>
                      <TableCell>{expense.category}</TableCell>
                      <TableCell>₹{expense.amount.toLocaleString()}</TableCell>
                      <TableCell>{new Date(expense.date).toLocaleDateString()}</TableCell>
                      <TableCell align="right">
                        <IconButton size="small" color="primary">
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDeleteExpense(expense.id)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </TabPanel>

        {/* Price List Tab */}
        <TabPanel value={tabValue} index={2}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Price List
            </Typography>
            <Button variant="contained" startIcon={<AddIcon />} sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              Download as PDF
            </Button>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            Your price list is automatically generated from your packages and add-ons. Update them in the Packages section to reflect changes here.
          </Alert>

          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                Package Pricing Summary
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                      <TableCell sx={{ fontWeight: 'bold' }}>Package</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }} align="right">
                        Price
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell>Basic Package</TableCell>
                      <TableCell align="right">₹50,000</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Premium Package</TableCell>
                      <TableCell align="right">₹100,000</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Luxury Package</TableCell>
                      <TableCell align="right">₹150,000</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </TabPanel>
      </Card>

      {/* Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {dialogType === 'voucher' ? 'Create Voucher' : 'Add Expense'}
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          {dialogType === 'voucher' ? (
            <>
              <TextField fullWidth label="Voucher Code" margin="normal" />
              <TextField fullWidth label="Discount Type" select margin="normal" />
              <TextField fullWidth label="Discount Value" type="number" margin="normal" />
              <TextField fullWidth label="Max Usage" type="number" margin="normal" />
            </>
          ) : (
            <>
              <TextField fullWidth label="Description" margin="normal" />
              <TextField fullWidth label="Amount" type="number" margin="normal" />
              <TextField fullWidth label="Category" margin="normal" />
              <TextField fullWidth label="Date" type="date" margin="normal" InputLabelProps={{ shrink: true }} />
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleCloseDialog}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MoreFeatures;
