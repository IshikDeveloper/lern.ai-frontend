
import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Stack,
  Typography,
  TextField,
  Button,
  Paper,
  AppBar,
  Toolbar,
  IconButton,
  Popover,
  Grid,
  Card,
  CardContent,
  Chip,
  Fade,
  Collapse,
  CircularProgress,
  Avatar,
  Container,
  useTheme,
  alpha
} from '@mui/material';
import {
  Send,
  AutoAwesome,
  Menu,
  Close,
  Info,
  ArrowForward,
  Psychology,
  Speed,
  Groups,
  ExpandLess,
  ExpandMore,
  ArrowBack
} from '@mui/icons-material';

// Modern Conversation Component with MUI
const ConversationPage = ({ conversation = [], onSend, isLoading = false }) => {
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef(null);
  const theme = useTheme();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation]);

  const handleSend = () => {
    if (!message.trim() || isLoading) return;
    onSend(message);
    setMessage("");
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };


  return (
    <Stack 
      sx={{ 
        height: '100%',
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)',
        position: 'relative'
      }}
    >
      {/* Chat Container */}
      <Box 
        sx={{ 
          flexGrow: 1, 
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        <Box 
          sx={{ 
            height: '100%', 
            overflowY: 'auto', 
            px: { xs: 2, md: 4 }, 
            py: 3,
            '&::-webkit-scrollbar': {
              width: '6px',
            },
            '&::-webkit-scrollbar-track': {
              background: alpha(theme.palette.common.white, 0.1),
              borderRadius: '10px',
            },
            '&::-webkit-scrollbar-thumb': {
              background: alpha(theme.palette.primary.main, 0.5),
              borderRadius: '10px',
            },
          }}
        >
          {conversation.length === 0 ? (
            <Box 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                height: '100%',
                textAlign: 'center'
              }}
            >
              <Stack spacing={3} alignItems="center">
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    background: 'linear-gradient(135deg, #6ae3ff, #b794f6)',
                    fontSize: '2rem'
                  }}
                >
                  <AutoAwesome />
                </Avatar>
                <Typography 
                  variant="h6" 
                  sx={{ 
                    color: alpha(theme.palette.common.white, 0.7),
                    fontWeight: 300
                  }}
                >
                  Start a conversation to begin your learning journey
                </Typography>
              </Stack>
            </Box>
          ) : (
            <Stack spacing={3}>
              {conversation.map((msg, i) => (
                <Fade in={true} key={i} timeout={500}>
                  <Box 
                    sx={{ 
                      display: 'flex', 
                      justifyContent: msg.sender === "user" ? "flex-end" : "flex-start"
                    }}
                  >
                    <Paper
                      elevation={8}
                      sx={{
                        maxWidth: { xs: '85%', md: '70%' },
                        px: 3,
                        py: 2,
                        borderRadius: msg.sender === "user" ? '20px 20px 5px 20px' : '20px 20px 20px 5px',
                        background: msg.sender === "user" 
                          ? 'linear-gradient(135deg, #6ae3ff, #b794f6)'
                          : alpha(theme.palette.background.paper, 0.1),
                        backdropFilter: 'blur(20px)',
                        border: msg.sender === "user" 
                          ? 'none' 
                          : `1px solid ${alpha(theme.palette.common.white, 0.1)}`,
                        boxShadow: msg.sender === "user"
                          ? '0 8px 32px rgba(102, 126, 234, 0.3)'
                          : '0 8px 32px rgba(0, 0, 0, 0.3)',
                      }}
                    >
                      <Typography
                        sx={{
                          color: msg.sender === "user" 
                            ? theme.palette.common.white 
                            : alpha(theme.palette.common.white, 0.9),
                          whiteSpace: 'pre-wrap',
                          lineHeight: 1.6,
                          fontSize: '1rem'
                        }}
                      >
                        {msg.text}
                      </Typography>
                    </Paper>
                  </Box>
                </Fade>
              ))}
              
              {isLoading && (
                <Fade in={true}>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <Paper
                      elevation={8}
                      sx={{
                        px: 3,
                        py: 2,
                        borderRadius: '20px 20px 20px 5px',
                        background: alpha(theme.palette.background.paper, 0.1),
                        backdropFilter: 'blur(20px)',
                        border: `1px solid ${alpha(theme.palette.common.white, 0.1)}`,
                      }}
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <CircularProgress size={16} sx={{ color: theme.palette.primary.main }} />
                        <Typography sx={{ color: alpha(theme.palette.common.white, 0.7) }}>
                          Thinking...
                        </Typography>
                      </Stack>
                    </Paper>
                  </Box>
                </Fade>
              )}
              
              <div ref={messagesEndRef} />
            </Stack>
          )}
        </Box>
      </Box>

      {/* Input Area */}
      <Box 
        sx={{ 
          p: { xs: 2, md: 3 },
          background: alpha(theme.palette.background.default, 0.8),
          backdropFilter: 'blur(20px)',
          borderTop: `1px solid ${alpha(theme.palette.common.white, 0.1)}`
        }}
      >
        <Container maxWidth="lg">
          <Paper
            elevation={12}
            sx={{
              p: 1,
              borderRadius: 8,
              background: alpha(theme.palette.background.paper, 0.1),
              backdropFilter: 'blur(20px)',
              border: `1px solid ${alpha(theme.palette.common.white, 0.1)}`,
            }}
          >
            <Stack direction="row" spacing={2} alignItems="flex-end">
              <TextField
                fullWidth
                multiline
                maxRows={4}
                placeholder="Ask me anything..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                variant="standard"
                InputProps={{
                  disableUnderline: true,
                  sx: {
                    color: theme.palette.common.white,
                    fontSize: '1.1rem',
                    px: 2,
                    py: 1,
                    '& ::placeholder': {
                      color: alpha(theme.palette.common.white, 0.5),
                      opacity: 1,
                    }
                  }
                }}
              />
              <IconButton
                onClick={handleSend}
                disabled={!message.trim() || isLoading}
                sx={{
                  background: 'linear-gradient(135deg, #6ae3ff, #b794f6)',
                  color: theme.palette.common.white,
                  width: 48,
                  height: 48,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #6ae3ff, #b794f6)',
                    transform: 'scale(1.05)',
                  },
                  '&:disabled': {
                    background: alpha(theme.palette.common.white, 0.1),
                    color: alpha(theme.palette.common.white, 0.3),
                  },
                  transition: 'all 0.2s ease-in-out',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                }}
              >
                <Send />
              </IconButton>
            </Stack>
          </Paper>
        </Container>
      </Box>
    </Stack>
  );
};

// Modern Homepage Component with MUI
const HomePage = ({ onStartChat, userName = "User" }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const theme = useTheme();

  const handleAboutClick = (event) => {
    setAnchorEl(event.currentTarget);
    setShowAbout(!showAbout);
  };

  const handleAboutClose = () => {
    setShowAbout(false);
    setAnchorEl(null);
  };

  const handleStartChat = () => {
    if (inputValue.trim()) {
      onStartChat(inputValue);
      setInputValue("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleStartChat();
    }
  };

  const features = [
    { 
      icon: Psychology, 
      title: "Advanced AI", 
      desc: "Powered by Claude Sonnet 3.5 with Cambridge materials",
      color: '#667eea'
    },
    { 
      icon: Speed, 
      title: "Lightning Fast", 
      desc: "Optimized performance for instant responses",
      color: '#f093fb' 
    },
    { 
      icon: Groups, 
      title: "Scalable", 
      desc: "Built to handle thousands of concurrent users",
      color: '#4facfe'
    }
  ];

  const quickStarters = [
    "Explain quantum computing in simple terms",
    "Help me plan a project timeline", 
    "What are the latest AI trends?",
    "Teach me about machine learning"
  ];

  return (
    <Box 
      sx={{ 
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Navigation */}
      <AppBar 
        position="sticky" 
        elevation={0}
        sx={{ 
          background: alpha(theme.palette.background.default, 0.8),
          backdropFilter: 'blur(20px)',
          borderBottom: `1px solid ${alpha(theme.palette.common.white, 0.1)}`
        }}
      >
        <Toolbar>
          <Stack direction="row" alignItems="center" spacing={2} sx={{ flexGrow: 1 }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'conic-gradient(from 210deg, #6ae3ff, #b794f6)',
                boxShadow: '0 0 40px rgba(106,227,255,0.35), inset 0 0 35px rgba(255,255,255,0.15)',
                position: 'relative',
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  inset: '2px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.35), rgba(255,255,255,0) 55%)',
                },
              }}
            />
            <Typography 
              variant="h5" 
              component="div" 
              sx={{ 
                fontWeight: 'bold',
                background: 'white',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              lern<span style={{ background: 'linear-gradient(135deg, #6ae3ff, #b794f6)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>.ai</span>
            </Typography>
          </Stack>
          
          <Stack direction="row" spacing={1} sx={{ display: { xs: 'none', md: 'flex' } }}>
            <IconButton
              onClick={handleAboutClick}
              sx={{ 
                color: alpha(theme.palette.common.white, 0.8),
                '&:hover': {
                  background: alpha(theme.palette.common.white, 0.1),
                }
              }}
            >
              <Info />
              {showAbout ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          </Stack>

          <IconButton
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            sx={{ 
              display: { xs: 'flex', md: 'none' },
              color: alpha(theme.palette.common.white, 0.8)
            }}
          >
            {isMenuOpen ? <Close /> : <Menu />}
          </IconButton>
        </Toolbar>

        {/* Mobile menu */}
        <Collapse in={isMenuOpen}>
          <Box sx={{ 
            px: 2, 
            pb: 2, 
            borderTop: `1px solid ${alpha(theme.palette.common.white, 0.1)}`,
            background: alpha(theme.palette.background.default, 0.9)
          }}>
            <Button
              startIcon={<Info />}
              onClick={handleAboutClick}
              sx={{ color: alpha(theme.palette.common.white, 0.8) }}
            >
              About
            </Button>
          </Box>
        </Collapse>
      </AppBar>

      {/* About Popover */}
      <Popover
        open={showAbout}
        anchorEl={anchorEl}
        onClose={handleAboutClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <Paper 
          sx={{ 
            p: 3,
            maxWidth: 350,
            background: alpha(theme.palette.background.paper, 0.95),
            backdropFilter: 'blur(20px)',
            border: `1px solid ${alpha(theme.palette.common.white, 0.1)}`
          }}
        >
          <Stack spacing={2}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              About lern.ai
            </Typography>
            <Typography sx={{ color: alpha(theme.palette.common.white, 0.8) }}>
              lern.ai uses Claude Sonnet 3.5 enhanced with Cambridge Learning Materials, 
              providing you with an advanced AI learning companion designed for educational excellence.
            </Typography>
          </Stack>
        </Paper>
      </Popover>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Stack spacing={8} alignItems="center">
          {/* Hero Section */}
          <Stack spacing={4} alignItems="center" textAlign="center">
            <Typography 
              variant="h2" 
              sx={{ 
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #6ae3ff, #b794f6)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: { xs: '2.5rem', md: '4rem' }
              }}
            >
              Welcome, {userName}
            </Typography>
            <Typography 
              variant="h5" 
              sx={{ 
                color: alpha(theme.palette.common.white, 0.7),
                maxWidth: 600,
                lineHeight: 1.6,
                fontWeight: 300
              }}
            >
              Your intelligent learning companion powered by advanced AI. Ask anything, learn everything.
            </Typography>
          </Stack>

          {/* Features */}
          {/*<Grid container spacing={4} sx={{ width: '100%' }}>
            {features.map((feature, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Fade in={true} timeout={500 + i * 200}>
                  <Card
                    elevation={8}
                    sx={{
                      height: '100%',
                      background: alpha(theme.palette.background.paper, 0.1),
                      backdropFilter: 'blur(20px)',
                      border: `1px solid ${alpha(theme.palette.common.white, 0.1)}`,
                      borderRadius: 4,
                      transition: 'all 0.3s ease-in-out',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: `0 20px 40px ${alpha(feature.color, 0.3)}`,
                      }
                    }}
                  >
                    <CardContent sx={{ p: 4, textAlign: 'center' }}>
                      <Avatar
                        sx={{
                          width: 60,
                          height: 60,
                          background: `linear-gradient(135deg, ${feature.color} 0%, ${feature.color}80 100%)`,
                          mx: 'auto',
                          mb: 3
                        }}
                      >
                        <feature.icon sx={{ fontSize: '2rem' }} />
                      </Avatar>
                      <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
                        {feature.title}
                      </Typography>
                      <Typography sx={{ color: alpha(theme.palette.common.white, 0.7) }}>
                        {feature.desc}
                      </Typography>
                    </CardContent>
                  </Card>
                </Fade>
              </Grid>
            ))}
          </Grid>*/}

          {/* Input Area */}
          <Stack spacing={4} sx={{ width: '100%', maxWidth: 800 }}>
            <Paper
              elevation={12}
              sx={{
                p: 2,
                borderRadius: 6,
                background: alpha(theme.palette.background.paper, 0.1),
                backdropFilter: 'blur(20px)',
                border: `1px solid ${alpha(theme.palette.common.white, 0.1)}`,
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center">
                <TextField
                  fullWidth
                  placeholder="How can I help you learn today?"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  variant="standard"
                  InputProps={{
                    disableUnderline: true,
                    sx: {
                      color: theme.palette.common.white,
                      fontSize: '1.2rem',
                      px: 2,
                      '& ::placeholder': {
                        color: alpha(theme.palette.common.white, 0.5),
                        opacity: 1,
                      }
                    }
                  }}
                />
                <IconButton
                  onClick={handleStartChat}
                  disabled={!inputValue.trim()}
                  sx={{
                    background: 'linear-gradient(135deg, #6ae3ff, #b794f6)',
                    color: theme.palette.common.white,
                    width: 56,
                    height: 56,
                    '&:hover': {
                      background: 'linear-gradient(135deg, #6ae3ff, #b794f6)',
                      transform: 'scale(1.05)',
                    },
                    '&:disabled': {
                      background: alpha(theme.palette.common.white, 0.1),
                      color: alpha(theme.palette.common.white, 0.3),
                    },
                    transition: 'all 0.2s ease-in-out',
                    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                  }}
                >
                  <ArrowForward />
                </IconButton>
              </Stack>
            </Paper>

            {/* Quick Starters */}
            <Stack spacing={2} alignItems="center">
              <Typography sx={{ color: alpha(theme.palette.common.white, 0.6) }}>
                Or try one of these:
              </Typography>
              <Grid container spacing={2} justifyContent="center">
                {quickStarters.map((starter, i) => (
                  <Grid item xs={12} sm={6} key={i}>
                    <Chip
                      label={starter}
                      onClick={() => setInputValue(starter)}
                      sx={{
                        width: '100%',
                        height: 'auto',
                        py: 1,
                        px: 2,
                        background: alpha(theme.palette.background.paper, 0.1),
                        backdropFilter: 'blur(20px)',
                        border: `1px solid ${alpha(theme.palette.common.white, 0.1)}`,
                        color: alpha(theme.palette.common.white, 0.8),
                        fontSize: '0.9rem',
                        borderRadius: 3,
                        '&:hover': {
                          background: alpha(theme.palette.common.white, 0.1),
                          transform: 'translateY(-2px)',
                        },
                        transition: 'all 0.2s ease-in-out',
                        '& .MuiChip-label': {
                          whiteSpace: 'normal',
                          textAlign: 'center',
                        }
                      }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Stack>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default { HomePage, ConversationPage }