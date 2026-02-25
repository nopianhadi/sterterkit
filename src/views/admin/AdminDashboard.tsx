import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  LinearProgress,
} from '@mui/material';
import {
  Business as BusinessIcon,
  People as PeopleIcon,
  TrendingUp as TrendingIcon,
  AttachMoney as MoneyIcon,
  CheckCircle as VerifiedIcon,
} from '@mui/icons-material';

interface AdminStatCard {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
  trend?: string;
}

interface Vendor {
  id: number;
  companyName: string;
  category: string;
  totalClients: number;
  revenue: number;
  isVerified: boolean;
  status: string;
}

const AdminDashboard: React.FC = () => {
  const stats: AdminStatCard[] = [
    {
      title: 'Total Vendors',
      value: 145,
      icon: <BusinessIcon sx={{ fontSize: 40 }} />,
      color: '#667eea',
      trend: '+8',
    },
    {
      title: 'Total Clients',
      value: 2340,
      icon: <PeopleIcon sx={{ fontSize: 40 }} />,
      color: '#764ba2',
      trend: '+245',
    },
    {
      title: 'Platform Revenue',
      value: '₹25,45,000',
      icon: <MoneyIcon sx={{ fontSize: 40 }} />,
      color: '#f093fb',
      trend: '+18%',
    },
    {
      title: 'Verified Vendors',
      value: 98,
      icon: <VerifiedIcon sx={{ fontSize: 40 }} />,
      color: '#4facfe',
      trend: '67.6%',
    },
  ];

  const recentVendors: Vendor[] = [
    {
      id: 1,
      companyName: 'Premium Photography Studio',
      category: 'Photography',
      totalClients: 24,
      revenue: 245000,
      isVerified: true,
      status: 'active',
    },
    {
      id: 2,
      companyName: 'Floral Designs & Decorations',
      category: 'Decoration',
      totalClients: 15,
      revenue: 180000,
      isVerified: true,
      status: 'active',
    },
    {
      id: 3,
      companyName: 'Catering Delights',
      category: 'Catering',
      totalClients: 8,
      revenue: 95000,
      isVerified: false,
      status: 'pending',
    },
    {
      id: 4,
      companyName: 'Grand Venue Halls',
      category: 'Venue',
      totalClients: 32,
      revenue: 450000,
      isVerified: true,
      status: 'active',
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Platform overview and key metrics
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  right: -30,
                  top: -30,
                  width: 100,
                  height: 100,
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              <CardContent sx={{ position: 'relative', zIndex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 2,
                    }}
                  >
                    {React.cloneElement(stat.icon as React.ReactElement, {
                      sx: { ...((stat.icon as React.ReactElement).props.sx || {}), color: 'white' },
                    })}
                  </Box>
                  {stat.trend && (
                    <Typography variant="body2" sx={{ ml: 'auto' }}>
                      {stat.trend}
                    </Typography>
                  )}
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  {stat.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Recent Vendors & Analytics */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardHeader title="Recent Vendors" />
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                    <TableCell sx={{ fontWeight: 'bold' }}>Company Name</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Clients</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Revenue</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentVendors.map((vendor) => (
                    <TableRow key={vendor.id} hover>
                      <TableCell sx={{ fontWeight: 500 }}>{vendor.companyName}</TableCell>
                      <TableCell>{vendor.category}</TableCell>
                      <TableCell>{vendor.totalClients}</TableCell>
                      <TableCell>₹{vendor.revenue.toLocaleString()}</TableCell>
                      <TableCell>
                        <Chip
                          label={vendor.isVerified ? 'Verified' : 'Pending'}
                          color={vendor.isVerified ? 'success' : 'warning'}
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>

        {/* Key Metrics */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardHeader title="Key Metrics" />
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Vendor Verification Rate</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    67.6%
                  </Typography>
                </Box>
                <LinearProgress variant="determinate" value={67.6} />
              </Box>

              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Active Vendors</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    132 / 145
                  </Typography>
                </Box>
                <LinearProgress variant="determinate" value={91} />
              </Box>

              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Vendor Satisfaction</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    4.5 / 5.0
                  </Typography>
                </Box>
                <LinearProgress variant="determinate" value={90} />
              </Box>

              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Platform Growth</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    +18%
                  </Typography>
                </Box>
                <LinearProgress variant="determinate" value={100} />
              </Box>
            </CardContent>
          </Card>

          <Card sx={{ mt: 3 }}>
            <CardHeader title="Quick Actions" />
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Button variant="outlined" fullWidth size="small">
                Verify Vendors
              </Button>
              <Button variant="outlined" fullWidth size="small">
                View Reports
              </Button>
              <Button variant="outlined" fullWidth size="small">
                Manage Payments
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;
