import React, { useState } from 'react'
import { 
  Box, 
  Drawer, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemText, 
  ListItemIcon,
  Stack,
  Typography,
  Divider,
  IconButton
} from '@mui/material'
import { 
  Add as AddIcon,
  School as SchoolIcon,
  Chat as ChatIcon,
  Star as StarIcon,
  Help as HelpIcon
} from '@mui/icons-material'
import { useTheme } from '../contexts/ThemeContext'
import Pages from '../HomePages/thing'

const { HomePage, ConversationPage } = Pages

const drawerWidth = 280

const Home = () => {
  const { theme } = useTheme()

  // store all conversations with metadata
  const [conversations, setConversations] = useState({
    "Algebra help": { 
      messages: [{ sender: "ai", text: "I can help you with algebra! What specific topic?" }],
      timestamp: new Date().toLocaleDateString()
    },
    "Photosynthesis question": { 
      messages: [{ sender: "ai", text: "Let's explore how plants make their own food!" }],
      timestamp: new Date().toLocaleDateString()
    }
  })

  const [currentPage, setCurrentPage] = useState("home")
  const [starredConversations, setStarredConversations] = useState(new Set())

  // Function to create a new conversation
  const handleStartChat = (initialMessage) => {
    const convKey = initialMessage.length > 30 
      ? initialMessage.substring(0, 30) + "..." 
      : initialMessage

    const newConversation = {
      messages: [
        { sender: "user", text: initialMessage },
        { sender: "ai", text: "I'm here to help you learn! Let me assist you with this." }
      ],
      timestamp: new Date().toLocaleDateString()
    }

    setConversations(prev => ({
      ...prev,
      [convKey]: newConversation
    }))

    setCurrentPage(convKey)
  }

  // Send message handler
  const handleSendMessage = (convKey, message) => {
    setConversations(prev => ({
      ...prev,
      [convKey]: {
        ...prev[convKey],
        messages: [
          ...prev[convKey].messages,
          { sender: "user", text: message },
          { sender: "ai", text: "Great question! Here's how I can help you understand this better: " + message }
        ]
      }
    }))
  }

  // Toggle starred conversations
  const toggleStar = (convKey) => {
    setStarredConversations(prev => {
      const newSet = new Set(prev)
      if (newSet.has(convKey)) {
        newSet.delete(convKey)
      } else {
        newSet.add(convKey)
      }
      return newSet
    })
  }

  return (
    <Stack direction="row" sx={{ height: "100vh" }}>
      {/* Enhanced Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
          },
        }}
      >
        {/* Header */}
        <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 28,
                height: 28,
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
            lern<h4 style={{ background: 'linear-gradient(135deg, #6ae3ff, #b794f6)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>.ai</h4>
          </Typography>
          <Typography variant="caption" color="textSecondary">
            in progress!
          </Typography>
        </Box>

        <List disablePadding sx={{ flexGrow: 1, overflowY: 'auto' }}>
          {/* New Chat Button */}
          <ListItem disablePadding sx={{ p: 1 }}>
            <ListItemButton 
              onClick={() => setCurrentPage("home")}
              sx={{ 
                borderRadius: 1,
                backgroundColor: currentPage === "home" ? 'primary.main' : 'transparent',
                color: currentPage === "home" ? 'primary.contrastText' : 'inherit',
                '&:hover': {
                  backgroundColor: currentPage === "home" ? 'primary.dark' : 'action.hover',
                }
              }}
            >
              <ListItemIcon>
                <AddIcon sx={{ color: currentPage === "home" ? 'inherit' : 'primary.main' }} />
              </ListItemIcon>
              <ListItemText primary="New Chat" />
            </ListItemButton>
          </ListItem>

          <Divider sx={{ my: 1 }} />

          {/* Recent Conversations */}
          <ListItem>
            <Typography variant="subtitle2" color="textSecondary" sx={{ fontWeight: 600 }}>
              RECENT CHATS
            </Typography>
          </ListItem>

          {Object.entries(conversations).map(([convKey, conv]) => (
            <ListItem key={convKey} disablePadding sx={{ px: 1 }}>
              <ListItemButton 
                onClick={() => setCurrentPage(convKey)}
                sx={{ 
                  borderRadius: 1,
                  backgroundColor: currentPage === convKey ? 'action.selected' : 'transparent'
                }}
              >
                <ListItemIcon>
                  <ChatIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary={convKey}
                  secondary={conv.timestamp}
                  primaryTypographyProps={{ fontSize: '0.875rem' }}
                  secondaryTypographyProps={{ fontSize: '0.75rem' }}
                />
                <IconButton 
                  size="small" 
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleStar(convKey)
                  }}
                >
                  <StarIcon 
                    fontSize="small" 
                    sx={{ 
                      color: starredConversations.has(convKey) ? '#FFD700' : 'action.disabled' 
                    }} 
                  />
                </IconButton>
              </ListItemButton>
            </ListItem>
          ))}

          {/* Starred Conversations */}
          {starredConversations.size > 0 && (
            <>
              <Divider sx={{ my: 2 }} />
              <ListItem>
                <Typography variant="subtitle2" color="textSecondary" sx={{ fontWeight: 600 }}>
                  STARRED
                </Typography>
              </ListItem>
              {Array.from(starredConversations).map((convKey) => (
                <ListItem key={`starred-${convKey}`} disablePadding sx={{ px: 1 }}>
                  <ListItemButton 
                    onClick={() => setCurrentPage(convKey)}
                    sx={{ borderRadius: 1 }}
                  >
                    <ListItemIcon>
                      <StarIcon sx={{ color: '#FFD700' }} fontSize="small" />
                    </ListItemIcon>
                    <ListItemText 
                      primary={convKey}
                      primaryTypographyProps={{ fontSize: '0.875rem' }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </>
          )}
        </List>

        {/* Footer */}
        <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
          <ListItemButton sx={{ borderRadius: 1 }}>
            <ListItemIcon>
              <HelpIcon />
            </ListItemIcon>
            <ListItemText primary="Help & Tips" />
          </ListItemButton>
        </Box>
      </Drawer>

      {/* Content Area */}
      <Box sx={{ flexGrow: 1, overflow: "auto" }}>
        {currentPage === "home" ? (
          <HomePage 
            onStartChat={handleStartChat}
            userName="Student"
          />
        ) : (
          <ConversationPage
            conversation={conversations[currentPage]?.messages || []}
            onSend={(msg) => handleSendMessage(currentPage, msg)}
            isLoading={false}
          />
        )}
      </Box>
    </Stack>
  )
}

export default Home