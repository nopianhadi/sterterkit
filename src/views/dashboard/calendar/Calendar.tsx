import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Grid,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Paper,
} from '@mui/material';
import {
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Add as AddIcon,
} from '@mui/icons-material';

interface CalendarEvent {
  id: number;
  title: string;
  date: Date;
  clientName: string;
  location?: string;
  isCompleted: boolean;
}

const CalendarView: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 1, 1));
  const [events, setEvents] = useState<CalendarEvent[]>([
    {
      id: 1,
      title: 'Wedding Photography',
      date: new Date(2024, 1, 15),
      clientName: 'Priya & Arjun',
      location: 'Palace Hall, City Center',
      isCompleted: false,
    },
    {
      id: 2,
      title: 'Pre-wedding Shoot',
      date: new Date(2024, 1, 10),
      clientName: 'Neha & Rohan',
      location: 'Beach Resort',
      isCompleted: false,
    },
    {
      id: 3,
      title: 'Engagement Ceremony',
      date: new Date(2024, 1, 25),
      clientName: 'Isha & Vivek',
      location: 'Hotel Grand',
      isCompleted: false,
    },
  ]);
  const [openDialog, setOpenDialog] = useState(false);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = [];

  // Empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // Days of the month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const handlePreviousMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)
    );
  };

  const getEventsForDate = (day: number | null) => {
    if (!day) return [];
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return events.filter(
      (e) =>
        e.date.getDate() === date.getDate() &&
        e.date.getMonth() === date.getMonth() &&
        e.date.getFullYear() === date.getFullYear()
    );
  };

  const monthYear = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
            Calendar
          </Typography>
          <Typography variant="body2" color="textSecondary">
            View and manage your events
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenDialog(true)}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          }}
        >
          Add Event
        </Button>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardHeader
              title={monthYear}
              action={
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button size="small" onClick={handlePreviousMonth} startIcon={<ChevronLeftIcon />}>
                  </Button>
                  <Button size="small" onClick={handleNextMonth} endIcon={<ChevronRightIcon />}>
                  </Button>
                </Box>
              }
            />
            <CardContent>
              {/* Day headers */}
              <Grid container spacing={1} sx={{ mb: 2 }}>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <Grid item xs={12 / 7} key={day}>
                    <Typography
                      align="center"
                      sx={{
                        fontWeight: 'bold',
                        color: '#667eea',
                        fontSize: '0.875rem',
                      }}
                    >
                      {day}
                    </Typography>
                  </Grid>
                ))}
              </Grid>

              {/* Calendar grid */}
              <Grid container spacing={1}>
                {days.map((day, index) => (
                  <Grid item xs={12 / 7} key={index}>
                    <Paper
                      sx={{
                        aspectRatio: '1',
                        p: 1,
                        backgroundColor: day ? '#fafafa' : 'transparent',
                        border: day ? '1px solid #e0e0e0' : 'none',
                        cursor: day ? 'pointer' : 'default',
                        '&:hover': day ? { backgroundColor: '#f0f0f0' } : {},
                        display: 'flex',
                        flexDirection: 'column',
                        minHeight: 100,
                      }}
                    >
                      {day && (
                        <>
                          <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
                            {day}
                          </Typography>
                          <Box sx={{ flex: 1, overflow: 'auto' }}>
                            {getEventsForDate(day).map((event) => (
                              <Chip
                                key={event.id}
                                label={event.title}
                                size="small"
                                sx={{
                                  display: 'block',
                                  width: '100%',
                                  mb: 0.5,
                                  fontSize: '0.65rem',
                                  height: 'auto',
                                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                  color: 'white',
                                }}
                              />
                            ))}
                          </Box>
                        </>
                      )}
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Upcoming Events */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardHeader title="Upcoming Events" />
            <CardContent sx={{ p: 0 }}>
              {events.map((event) => (
                <Box
                  key={event.id}
                  sx={{
                    p: 2,
                    borderBottom: '1px solid #e0e0e0',
                    '&:last-child': { borderBottom: 'none' },
                  }}
                >
                  <Typography sx={{ fontWeight: 'bold', mb: 0.5 }}>
                    {event.title}
                  </Typography>
                  <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 0.5 }}>
                    {event.date.toLocaleDateString()}
                  </Typography>
                  <Typography variant="caption" color="textSecondary" sx={{ display: 'block' }}>
                    Client: {event.clientName}
                  </Typography>
                  {event.location && (
                    <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mt: 0.5 }}>
                      Location: {event.location}
                    </Typography>
                  )}
                  <Box sx={{ mt: 1 }}>
                    <Chip
                      label={event.isCompleted ? 'Completed' : 'Upcoming'}
                      color={event.isCompleted ? 'success' : 'warning'}
                      size="small"
                      variant="outlined"
                    />
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Event Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Event</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <TextField fullWidth label="Event Title" sx={{ mb: 2 }} />
          <TextField fullWidth label="Client Name" sx={{ mb: 2 }} />
          <TextField fullWidth label="Date" type="date" InputLabelProps={{ shrink: true }} sx={{ mb: 2 }} />
          <TextField fullWidth label="Location" />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setOpenDialog(false)}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CalendarView;
