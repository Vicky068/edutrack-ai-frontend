import React from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { 
  Container, 
  Grid, 
  Typography, 
  Button, 
  Card, 
  CardContent, 
  Box, 
  Avatar, 
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider
} from '@mui/material'
import SchoolIcon from '@mui/icons-material/School'
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver'
import RateReviewIcon from '@mui/icons-material/RateReview'
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import FacebookIcon from '@mui/icons-material/Facebook'
import TwitterIcon from '@mui/icons-material/Twitter'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import GitHubIcon from '@mui/icons-material/GitHub'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

export default function LandingPage() {
  const { token, user } = useSelector((state) => state.auth)

  const getDashboardPath = (role) => {
    if (role === 'admin') return '/admin'
    if (role === 'mentor') return '/mentor'
    if (role === 'evaluator') return '/evaluator'
    if (role === 'student') return '/student'
    return '/'
  }

  const features = [
    {
      title: 'Credible Mentorship',
      desc: 'Connect with expert mentors who design tailored curriculum tasks, track group performance, and provide guidance.',
      role: 'Mentor Insights',
      icon: <RecordVoiceOverIcon sx={{ fontSize: 36, color: '#ff9100' }} />,
    },
    {
      title: 'Quality Evaluation',
      desc: 'Empower evaluators to review student submissions, provide grading feedback, and record marks seamlessly.',
      role: 'Evaluation Flow',
      icon: <RateReviewIcon sx={{ fontSize: 36, color: '#ff9100' }} />,
    },
    {
      title: 'AI Recommendations',
      desc: 'Students receive instant AI recommendations, task analysis, and custom performance feedback as they submit assignments.',
      role: 'Student Autonomy',
      icon: <SchoolIcon sx={{ fontSize: 36, color: '#ff9100' }} />,
    },
    {
      title: 'System Governance',
      desc: 'Robust admin tools to onboard users, manage roles, adjust permissions, and monitor system analytics.',
      role: 'Admin Controls',
      icon: <AdminPanelSettingsIcon sx={{ fontSize: 36, color: '#ff9100' }} />,
    },
  ]

  const workflowSteps = [
    {
      step: '01',
      title: 'Define Rubrics',
      desc: 'Mentors create tasks and attach evaluation rubrics with AI performance rules.',
    },
    {
      step: '02',
      title: 'Submit Assignments',
      desc: 'Students submit coursework files, code repositories, or reports to their portal.',
    },
    {
      step: '03',
      title: 'AI InstanGrade',
      desc: 'The AI model analyzes work immediately, delivering instant scores and recommendations.',
    },
    {
      step: '04',
      title: 'Final Evaluation',
      desc: 'Evaluators verify details, adjust scores if necessary, and write qualitative reviews.',
    },
  ]

  const faqs = [
    {
      q: 'How does the AI recommendation & grading helper work?',
      a: 'The system uses advanced language models to evaluate student submissions against rubrics set up by mentors. It checks for style, correctness, and rubric requirements, rendering immediate feedback reports so students do not have to wait for manual reviews to learn.',
    },
    {
      q: 'Can evaluators or mentors override the AI suggestions?',
      a: 'Absolutely! The AI is strictly assistive. Evaluators and mentors retain full control. They can manually review any submission, override grades, add custom annotations, and lock in the final score.',
    },
    {
      q: 'Is there a live notification system for updates?',
      a: 'Yes, EduTrack AI features Socket.io-based real-time alerts. As soon as a student uploads an assignment, a mentor posts a task, or an evaluator grades work, relevant parties receive instant bell notifications in the app.',
    },
    {
      q: 'What visual analytics are available on dashboards?',
      a: 'Each user role has a custom analytics suite. Students track grade trends and core skills. Mentors and Evaluators see cohort performance distributions. Admins monitor platform engagement, registration velocity, and active server nodes.',
    },
  ]

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f4f6f9' }}>
      
      {/* Hero Section */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #1e3d59 0%, #0c1824 100%)', 
        color: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
        py: { xs: 10, md: 16 }
      }}>
        {/* Glow orbs */}
        <Box sx={{
          position: 'absolute',
          top: '-15%',
          right: '-10%',
          width: { xs: '300px', md: '500px' },
          height: { xs: '300px', md: '500px' },
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 145, 0, 0.12) 0%, rgba(255, 145, 0, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 1
        }} />
        <Box sx={{
          position: 'absolute',
          bottom: '-20%',
          left: '-10%',
          width: { xs: '300px', md: '600px' },
          height: { xs: '300px', md: '600px' },
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(30, 61, 89, 0.4) 0%, rgba(30, 61, 89, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 1
        }} />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={7} className="animate-fade-in">
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 2, py: 0.75, borderRadius: 20, backgroundColor: 'rgba(255, 145, 0, 0.15)', mb: 3 }}>
                <AutoAwesomeIcon sx={{ color: '#ff9100', fontSize: 16 }} />
                <Typography variant="body2" sx={{ color: '#ff9100', fontWeight: 800, fontSize: '0.8rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                  AI-Powered Learning Platform
                </Typography>
              </Box>
              
              <Typography 
                variant="h1" 
                sx={{ 
                  fontSize: { xs: '2.5rem', sm: '3rem', md: '4rem' }, 
                  fontWeight: 900, 
                  lineHeight: 1.15, 
                  color: '#ffffff',
                  mb: 3 
                }}
              >
                Supercharge Your Learning With <span style={{ color: '#ff9100', textShadow: '0 0 30px rgba(255, 145, 0, 0.3)' }}>EduTrack AI</span>
              </Typography>
              
              <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.75)', mb: 5, fontWeight: 500, lineHeight: 1.6, maxWidth: 620 }}>
                A robust, intelligent portal connecting Students, Mentors, Evaluators, and Admins. Track tasks, receive detailed evaluations, and unlock custom AI-driven insights to accelerate educational outcomes.
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                {token && user ? (
                  <Button 
                    variant="contained" 
                    color="secondary" 
                    component={RouterLink} 
                    to={getDashboardPath(user.role)}
                    size="large"
                    sx={{ 
                      backgroundColor: '#ff9100', 
                      color: '#fff', 
                      fontWeight: 800,
                      px: 4, 
                      py: 1.8,
                      borderRadius: 3,
                      boxShadow: '0px 8px 24px rgba(255, 145, 0, 0.35)',
                      '&:hover': { 
                        backgroundColor: '#e07e00',
                        boxShadow: '0px 12px 28px rgba(255, 145, 0, 0.5)'
                      } 
                    }}
                  >
                    Go to Dashboard
                  </Button>
                ) : (
                  <Button 
                    variant="contained" 
                    color="secondary" 
                    component={RouterLink} 
                    to="/login"
                    size="large"
                    sx={{ 
                      backgroundColor: '#ff9100', 
                      color: '#fff', 
                      fontWeight: 800,
                      px: 5, 
                      py: 2,
                      borderRadius: 3,
                      boxShadow: '0px 8px 24px rgba(255, 145, 0, 0.35)',
                      '&:hover': { 
                        backgroundColor: '#e07e00',
                        boxShadow: '0px 12px 28px rgba(255, 145, 0, 0.5)'
                      } 
                    }}
                  >
                    Login to Portal
                  </Button>
                )}
              </Box>
            </Grid>

            <Grid item xs={12} md={5} className="animate-float">
              {/* Visual glassmorphism mock card showcasing AI feature */}
              <Paper 
                elevation={6} 
                sx={{ 
                  p: 4, 
                  borderRadius: 5, 
                  background: 'rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  boxShadow: '0px 20px 40px rgba(0, 0, 0, 0.25)',
                  color: '#ffffff'
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#ffffff' }}>Student Analytics</Typography>
                  <AutoAwesomeIcon sx={{ color: '#ff9100' }} />
                </Box>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, mb: 3.5 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', pb: 1.5 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>Active Assignments</Typography>
                    <Typography variant="body2" sx={{ color: '#ff9100', fontWeight: 800 }}>5 Pending</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', pb: 1.5 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>Avg. AI Grade</Typography>
                    <Typography variant="body2" sx={{ color: '#ffffff', fontWeight: 800 }}>A- (89%)</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', pb: 1.5 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>Skills Boosted</Typography>
                    <Typography variant="body2" sx={{ color: '#26a69a', fontWeight: 800 }}>Critical Thinking, Coding</Typography>
                  </Box>
                </Box>
                
                <Box sx={{ p: 2.5, backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 3, border: '1px solid rgba(255,255,255,0.08)' }}>
                  <Typography variant="body2" sx={{ fontWeight: 800, color: '#ff9100', mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    💡 AI Recommendation:
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.5, display: 'block' }}>
                    Focus on structural modularity in your next code review. Your logical scores are high but clean architecture can be optimized.
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Feature Pillar Section */}
      <Box sx={{ backgroundColor: '#ffffff', py: { xs: 10, md: 14 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 10 }}>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, color: '#1e3d59' }}>
              A Unified Educational Workflow
            </Typography>
            <Typography variant="body1" sx={{ color: '#5c6b73', maxWidth: 600, mx: 'auto', fontSize: '1.05rem' }}>
              Four specialized portal interfaces work together to provide tracking, grading, and automated AI assistance.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {features.map((feat, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card 
                  elevation={0}
                  sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    border: '1px solid rgba(30, 61, 89, 0.08)',
                    borderRadius: 4,
                    boxShadow: '0 8px 30px rgba(30, 61, 89, 0.02)',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    '&:hover': {
                      transform: 'translateY(-6px)',
                      boxShadow: '0px 16px 40px rgba(30, 61, 89, 0.08)',
                      borderColor: 'rgba(255, 145, 0, 0.4)'
                    }
                  }}
                >
                  <CardContent sx={{ flexGrow: 1, p: 4 }}>
                    <Box sx={{ mb: 3, display: 'inline-flex', p: 1.5, borderRadius: 3, backgroundColor: 'rgba(255, 145, 0, 0.08)' }}>
                      {feat.icon}
                    </Box>
                    
                    <Typography 
                      variant="h5" 
                      sx={{ 
                        fontWeight: 800, 
                        color: '#1e3d59',
                        mb: 2,
                        position: 'relative',
                        display: 'inline-block',
                        pb: 1
                      }}
                    >
                      {feat.title}
                      <span style={{ 
                        position: 'absolute', 
                        bottom: 0, 
                        left: 0, 
                        width: '32px', 
                        height: '3px', 
                        backgroundColor: '#ff9100', 
                        borderRadius: '2px' 
                      }}></span>
                    </Typography>
                    
                    <Typography variant="body2" sx={{ color: '#5c6b73', mt: 1, lineHeight: 1.6 }}>
                      {feat.desc}
                    </Typography>
                  </CardContent>
                  
                  <Box sx={{ px: 4, pb: 4 }}>
                    <Typography variant="caption" sx={{ color: '#ff9100', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1.2 }}>
                      {feat.role}
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* How it Works Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 10, md: 14 } }}>
        <Box sx={{ textAlign: 'center', mb: 10 }}>
          <Typography 
            variant="h3" 
            sx={{ 
              fontWeight: 800, 
              mb: 2,
              position: 'relative',
              display: 'inline-block',
              pb: 1.5
            }}
          >
            How EduTrack Works
            <span style={{ 
              position: 'absolute', 
              bottom: 0, 
              left: '50%', 
              transform: 'translateX(-50%)',
              width: '80px', 
              height: '4px', 
              backgroundColor: '#ff9100', 
              borderRadius: '2px' 
            }}></span>
          </Typography>
          <Typography variant="body1" sx={{ color: '#5c6b73', mt: 2, maxWidth: 600, mx: 'auto', fontSize: '1.05rem' }}>
            A streamlined process ensuring quick feedback, quality reviews, and deep analytics.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {workflowSteps.map((step, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx}>
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 4, 
                  height: '100%', 
                  borderRadius: 4, 
                  backgroundColor: '#ffffff', 
                  border: '1px solid rgba(30, 61, 89, 0.06)',
                  boxShadow: '0 8px 30px rgba(30, 61, 89, 0.01)',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s',
                  '&:hover': {
                    boxShadow: '0 12px 36px rgba(30, 61, 89, 0.05)',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                <Typography 
                  variant="h2" 
                  sx={{ 
                    fontWeight: 900, 
                    color: 'rgba(255, 145, 0, 0.12)', 
                    fontSize: '4rem',
                    lineHeight: 1,
                    mb: 2 
                  }}
                >
                  {step.step}
                </Typography>
                
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e3d59', mb: 1.5 }}>
                  {step.title}
                </Typography>
                
                <Typography variant="body2" sx={{ color: '#5c6b73', lineHeight: 1.6 }}>
                  {step.desc}
                </Typography>
                
                {idx < 3 && (
                  <Box 
                    sx={{ 
                      display: { xs: 'none', md: 'flex' }, 
                      position: 'absolute', 
                      right: -20, 
                      top: '50%', 
                      transform: 'translateY(-50%)',
                      zIndex: 3,
                      color: 'rgba(255, 145, 0, 0.4)' 
                    }}
                  >
                    <ArrowForwardIcon />
                  </Box>
                )}
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* AI Capabilities Section */}
      <Container maxWidth="lg" sx={{ pb: { xs: 10, md: 14 } }}>
        <Paper 
          elevation={0} 
          sx={{ 
            p: { xs: 4, md: 6 }, 
            borderRadius: 5, 
            background: 'linear-gradient(135deg, #1e3d59 0%, #112233 100%)', 
            color: '#fff', 
            position: 'relative', 
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(30, 61, 89, 0.15)'
          }}
        >
          {/* Subtle background glow */}
          <Box sx={{
            position: 'absolute',
            bottom: '-30%',
            right: '-10%',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 145, 0, 0.15) 0%, rgba(255, 145, 0, 0) 70%)',
            pointerEvents: 'none'
          }} />

          <Box sx={{ position: 'relative', zIndex: 2 }}>
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={8}>
                <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 2, py: 0.5, borderRadius: 20, backgroundColor: 'rgba(255, 145, 0, 0.18)', mb: 3.5 }}>
                  <AutoAwesomeIcon sx={{ color: '#ff9100', fontSize: 14 }} />
                  <Typography variant="caption" sx={{ color: '#ff9100', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Core AI Integration
                  </Typography>
                </Box>
                
                <Typography variant="h3" sx={{ fontWeight: 800, mb: 3, color: '#ffffff', fontSize: { xs: '2rem', md: '2.5rem' }, lineHeight: 1.2 }}>
                  Instant, Assistive Feedback Powered by Gemini 1.5 Flash
                </Typography>
                
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 4, fontSize: '1.05rem', lineHeight: 1.65 }}>
                  Our platform connects directly with Google's state-of-the-art **Gemini 1.5 Flash** model. It evaluates student performance records on the fly and generates structured educational suggestions instantly, avoiding any learning roadblocks.
                </Typography>

                <Grid container spacing={2.5}>
                  {[
                    'Gemini 1.5 Flash high-speed inference',
                    'Strict JSON schema validated outputs',
                    'Interactive 4-week study plan generation',
                    'Weak areas & target resources diagnosis',
                    'Custom motivational encouragement generator',
                    'Rubric-aligned grade helper analytics'
                  ].map((item, i) => (
                    <Grid item xs={12} sm={6} key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <CheckCircleOutlineIcon sx={{ color: '#ff9100', fontSize: 20 }} />
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem', fontWeight: 600 }}>{item}</Typography>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
              
              <Grid item xs={12} md={4} sx={{ display: 'flex', justifyContent: 'center' }}>
                <Box 
                  sx={{ 
                    position: 'relative', 
                    p: 3, 
                    borderRadius: '50%', 
                    backgroundColor: 'rgba(255, 145, 0, 0.08)', 
                    border: '1.5px dashed rgba(255, 145, 0, 0.25)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  <Avatar sx={{ width: 140, height: 140, backgroundColor: '#ff9100', boxShadow: '0px 0px 40px rgba(255, 145, 0, 0.4)' }}>
                    <AutoAwesomeIcon sx={{ fontSize: 60, color: '#fff' }} />
                  </Avatar>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </Container>

      {/* FAQ Section */}
      <Box sx={{ backgroundColor: '#ffffff', py: { xs: 10, md: 14 }, borderTop: '1px solid rgba(30, 61, 89, 0.05)', borderBottom: '1px solid rgba(30, 61, 89, 0.05)' }}>
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography 
              variant="h3" 
              sx={{ 
                fontWeight: 800, 
                mb: 2,
                position: 'relative',
                display: 'inline-block',
                color: '#1e3d59',
                pb: 1.5
              }}
            >
              Frequently Asked Questions
              <span style={{ 
                position: 'absolute', 
                bottom: 0, 
                left: '50%', 
                transform: 'translateX(-50%)',
                width: '80px', 
                height: '4px', 
                backgroundColor: '#ff9100', 
                borderRadius: '2px' 
              }}></span>
            </Typography>
            <Typography variant="body1" sx={{ color: '#5c6b73', mt: 2, fontSize: '1.05rem' }}>
              Have questions about the EduTrack AI platform? We have answers.
            </Typography>
          </Box>

          <Box>
            {faqs.map((faq, index) => (
              <Accordion 
                key={index} 
                elevation={0} 
                sx={{ 
                  mb: 2.5, 
                  border: '1px solid rgba(30, 61, 89, 0.08)', 
                  borderRadius: '12px !important', 
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.01)',
                  '&:before': { display: 'none' },
                  '&.Mui-expanded': {
                    boxShadow: '0 8px 24px rgba(30, 61, 89, 0.04)',
                    borderColor: 'rgba(255, 145, 0, 0.3)'
                  }
                }}
              >
                <AccordionSummary 
                  expandIcon={<ExpandMoreIcon sx={{ color: '#ff9100' }} />}
                  sx={{ py: 1, px: 3 }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.05rem', color: '#1e3d59' }}>
                    {faq.q}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ pb: 3.5, px: 3, pt: 0 }}>
                  <Typography variant="body2" sx={{ color: '#5c6b73', lineHeight: 1.65, fontSize: '0.925rem' }}>
                    {faq.a}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Rich Footer */}
      <Box sx={{ backgroundColor: '#0c1824', color: '#ffffff', pt: 10, pb: 4 }}>
        <Container maxWidth="lg">
          <Grid container spacing={5} sx={{ mb: 8 }}>
            {/* Column 1: Brand details */}
            <Grid item xs={12} sm={6} md={4}>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 900, 
                  display: 'flex', 
                  alignItems: 'center',
                  fontSize: '1.6rem',
                  mb: 3
                }}
              >
                <span style={{ color: '#ffffff' }}>EduTrack</span>
                <span style={{ color: '#ff9100', marginLeft: '4px' }}>AI</span>
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65)', mb: 4, lineHeight: 1.65, fontSize: '0.9rem' }}>
                Revolutionizing curriculum workflows, student assignment tracking, and evaluation loops using secure, assistive artificial intelligence metrics.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1.5 }}>
                {[
                  { icon: <FacebookIcon fontSize="small" />, color: '#1e3d59' },
                  { icon: <TwitterIcon fontSize="small" />, color: '#1e3d59' },
                  { icon: <LinkedInIcon fontSize="small" />, color: '#1e3d59' },
                  { icon: <GitHubIcon fontSize="small" />, color: '#1e3d59' }
                ].map((item, i) => (
                  <Avatar 
                    key={i}
                    sx={{ 
                      width: 38, 
                      height: 38, 
                      backgroundColor: 'rgba(255, 255, 255, 0.06)', 
                      color: '#ffffff',
                      cursor: 'pointer',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      transition: 'all 0.2s',
                      '&:hover': {
                        backgroundColor: '#ff9100',
                        color: '#ffffff',
                        borderColor: '#ff9100',
                        transform: 'translateY(-3px)',
                        boxShadow: '0 4px 12px rgba(255, 145, 0, 0.3)'
                      }
                    }}
                  >
                    {item.icon}
                  </Avatar>
                ))}
              </Box>
            </Grid>

            {/* Column 2: Portals & Roles */}
            <Grid item xs={6} sm={3} md={2}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#ff9100', mb: 3, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: 1.2 }}>
                Portals
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {['Student Portal', 'Mentor Console', 'Evaluator Hub', 'Admin Center'].map((text, i) => (
                  <Typography 
                    key={i} 
                    variant="body2" 
                    component={RouterLink}
                    to="/login"
                    sx={{ 
                      color: 'rgba(255,255,255,0.65)', 
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      transition: 'all 0.2s',
                      '&:hover': { color: '#ff9100', pl: 0.5 }
                    }}
                  >
                    {text}
                  </Typography>
                ))}
              </Box>
            </Grid>

            {/* Column 3: Platform Links */}
            <Grid item xs={6} sm={3} md={2}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#ff9100', mb: 3, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: 1.2 }}>
                Platform
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {['Home', 'Login Portal', 'About Us', 'Contact'].map((text, i) => {
                  const to = text === 'Home' ? '/' : text === 'Login Portal' ? '/login' : '/'
                  return (
                    <Typography 
                      key={i} 
                      variant="body2" 
                      component={RouterLink}
                      to={to}
                      sx={{ 
                        color: 'rgba(255,255,255,0.65)', 
                        textDecoration: 'none',
                        fontSize: '0.9rem',
                        transition: 'all 0.2s',
                        '&:hover': { color: '#ff9100', pl: 0.5 }
                      }}
                    >
                      {text}
                    </Typography>
                  )
                })}
              </Box>
            </Grid>

            {/* Column 4: Contact details */}
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#ff9100', mb: 3, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: 1.2 }}>
                Contact Support
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <LocationOnIcon sx={{ color: '#ff9100', fontSize: 20, mt: 0.25 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                    Sarrthi Education Campus, Sector 6, New Delhi, India
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <EmailIcon sx={{ color: '#ff9100', fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem' }}>
                    support@edutrackai.com
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <PhoneIcon sx={{ color: '#ff9100', fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem' }}>
                    +91 11-4567-8901
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', mb: 4 }} />

          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
              &copy; {new Date().getFullYear()} EduTrack AI. All rights reserved. 
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', display: 'flex', gap: 2.5 }}>
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span style={{ color: '#ff9100' }}>Built with Passion for Next-Gen Learning</span>
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}
