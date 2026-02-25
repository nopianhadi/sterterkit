import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  People as PeopleIcon,
  Trending as TrendingIcon,
  AttachMoney as MoneyIcon,
  Event as EventIcon,
  ArrowForward as ArrowIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router';

interface StatCard {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
  trend?: string;
}

interface RecentClient {
  id: number;
  name: string;
  status: string;
  date: string;
  amount?: string;
}

const DashboardHome: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<StatCard[]>([]);
  const [recentClients, setRecentClients] = useState<RecentClient[]>([]);

  useEffect(() => {
    // Mock data - will be replaced with API calls
    setStats([
      {
        title: 'Total Leads',
        value: 24,
        icon: <PeopleIcon sx={{ fontSize: 40 }} />,
        color: '#667eea',
        trend: '+12%',
      },
      {
        title: 'Active Clients',
        value: 8,
        icon: <TrendingIcon sx={{ fontSize: 40 }} />,
        color: '#764ba2',
        trend: '+5%',
      },
      {
        title: 'Revenue',
        value: '₹2,45,000',
        icon: <MoneyIcon sx={{ fontSize: 40 }} />,
        color: '#f093fb',
        trend: '+20%',
      },
      {
        title: 'Upcoming Events',
        value: 5,
        icon: <EventIcon sx={{ fontSize: 40 }} />,
        color: '#4facfe',
        trend: '+2',
      },
    ]);

    setRecentClients([
      {
        id: 1,
        name: 'Priya & Arjun',
        status: 'active',
        date: '2024-02-25',
        amount: '₹1,50,000',
      },
      {
        id: 2,
        name: 'Neha & Rohan',
        status: 'lead',
        date: '2024-02-23',
      },
      {
        id: 3,
        name: 'Sneha & Akshay',
        status: 'completed',
        date: '2024-02-20',
        amount: '₹95,000',
      },
      {
        id: 4,
        name: 'Isha & Vivek',
        status: 'active',
        date: '2024-02-18',
        amount: '₹2,00,000',
      },
    ]);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'lead':
        return 'warning';
      case 'completed':
        return 'info';
      default:
        return 'default';
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
          Welcome back!
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Here's what's happening with your business today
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

      {/* Recent Clients */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardHeader
              title="Recent Clients"
              action={
                <Button
                  size="small"
                  endIcon={<ArrowIcon />}
                  onClick={() => navigate('/dashboard/clients')}
                >
                  View All
                </Button>
              }
            />
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                    <TableCell>Client Name</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell>Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentClients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell sx={{ fontWeight: 500 }}>
                        {client.name}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={client.status.charAt(0).toUpperCase() + client.status.slice(1)}
                          color={getStatusColor(client.status) as any}
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>{client.amount || '-'}</TableCell>
                      <TableCell color="textSecondary">
                        {new Date(client.date).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardHeader title="Quick Actions" />
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Button
                fullWidth
                variant="contained"
                onClick={() => navigate('/dashboard/clients')}
              >
                Add New Client
              </Button>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate('/dashboard/packages')}
              >
                Create Package
              </Button>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate('/dashboard/calendar')}
              >
                View Calendar
              </Button>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate('/dashboard/more')}
              >
                View All Features
              </Button>
            </CardContent>
          </Card>

          {/* Progress */}
          <Card sx={{ mt: 3 }}>
            <CardHeader title="Profile Completion" />
            <CardContent>
              <Typography variant="body2" sx={{ mb: 1 }}>
                Complete your profile to unlock all features
              </Typography>
              <LinearProgress variant="determinate" value={65} sx={{ mb: 1 }} />
              <Typography variant="caption" color="textSecondary">
                65% Complete
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardHome;
