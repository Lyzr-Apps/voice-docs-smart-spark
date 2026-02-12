'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Loader2, Mic, MicOff, Phone, PhoneOff, Upload, FileText, Trash2, RefreshCw, Clock, TrendingUp, Users, AlertCircle, CheckCircle, Search, Filter, Download } from 'lucide-react'
import { uploadAndTrainDocument, getDocuments, deleteDocuments } from '@/lib/ragKnowledgeBase'

const THEME_VARS = {
  '--background': '35 29% 95%',
  '--foreground': '30 22% 14%',
  '--card': '35 29% 92%',
  '--card-foreground': '30 22% 14%',
  '--primary': '27 61% 26%',
  '--primary-foreground': '35 29% 98%',
  '--secondary': '35 20% 88%',
  '--secondary-foreground': '30 22% 14%',
  '--accent': '43 75% 38%',
  '--accent-foreground': '35 29% 98%',
  '--border': '27 61% 26%',
  '--muted': '35 15% 85%',
  '--muted-foreground': '30 22% 40%',
  '--sidebar-background': '35 25% 90%',
  '--sidebar-primary': '27 61% 26%'
} as React.CSSProperties

const RAG_ID = '698e0b979cd132f4b7b4d486'
const VOICE_AGENT_ID = '698e0bb0f4a646241d13adba'

interface Document {
  id: string
  name: string
  uploadDate: string
  status: 'processing' | 'ready'
  size?: string
}

interface ConversationRecord {
  id: string
  date: string
  duration: string
  query: string
  sentiment: 'positive' | 'neutral' | 'negative'
  outcome: string
  transcript?: string
  sources?: string[]
}

interface CallMetrics {
  totalCalls: number
  avgResponseTime: string
  satisfactionScore: number
  escalationRate: number
}

function DashboardSection({ sampleData, activeAgent }: { sampleData: boolean; activeAgent: string | null }) {
  const [metrics, setMetrics] = useState<CallMetrics>({
    totalCalls: 0,
    avgResponseTime: '0s',
    satisfactionScore: 0,
    escalationRate: 0
  })

  const [recentCalls, setRecentCalls] = useState<ConversationRecord[]>([])

  useEffect(() => {
    if (sampleData) {
      setMetrics({
        totalCalls: 47,
        avgResponseTime: '2.3s',
        satisfactionScore: 4.6,
        escalationRate: 8.5
      })
      setRecentCalls([
        {
          id: '1',
          date: '2026-02-12 14:32',
          duration: '3:45',
          query: 'Return policy for electronics',
          sentiment: 'positive',
          outcome: 'Resolved'
        },
        {
          id: '2',
          date: '2026-02-12 14:15',
          duration: '5:12',
          query: 'Shipping status inquiry',
          sentiment: 'neutral',
          outcome: 'Resolved'
        },
        {
          id: '3',
          date: '2026-02-12 13:58',
          duration: '2:20',
          query: 'Product specifications',
          sentiment: 'positive',
          outcome: 'Resolved'
        },
        {
          id: '4',
          date: '2026-02-12 13:41',
          duration: '7:33',
          query: 'Warranty claim process',
          sentiment: 'negative',
          outcome: 'Escalated'
        },
        {
          id: '5',
          date: '2026-02-12 13:22',
          duration: '4:18',
          query: 'Account access issues',
          sentiment: 'neutral',
          outcome: 'Resolved'
        }
      ])
    } else {
      setMetrics({
        totalCalls: 0,
        avgResponseTime: '0s',
        satisfactionScore: 0,
        escalationRate: 0
      })
      setRecentCalls([])
    }
  }, [sampleData])

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-800 border-green-300'
      case 'negative': return 'bg-red-100 text-red-800 border-red-300'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              Total Calls Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-serif font-semibold text-foreground">{metrics.totalCalls}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {sampleData ? '+12% from yesterday' : 'No calls yet'}
            </p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Avg Response Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-serif font-semibold text-foreground">{metrics.avgResponseTime}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {sampleData ? 'Within target' : 'No data'}
            </p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Satisfaction Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-serif font-semibold text-foreground">
              {metrics.satisfactionScore > 0 ? metrics.satisfactionScore.toFixed(1) : '0.0'}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {sampleData ? 'Out of 5.0' : 'No ratings yet'}
            </p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              Escalation Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-serif font-semibold text-foreground">
              {metrics.escalationRate > 0 ? `${metrics.escalationRate}%` : '0%'}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {sampleData ? 'Below average' : 'No escalations'}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border shadow-md">
        <CardHeader>
          <CardTitle className="font-serif">Recent Calls</CardTitle>
          <CardDescription>Latest customer interactions</CardDescription>
        </CardHeader>
        <CardContent>
          {recentCalls.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Phone className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No recent calls</p>
              <p className="text-sm mt-1">Enable sample data to see example interactions</p>
            </div>
          ) : (
            <ScrollArea className="h-[300px]">
              <div className="space-y-3">
                {recentCalls.map((call) => (
                  <div key={call.id} className="flex items-start gap-4 p-3 rounded-lg bg-card border border-border hover:shadow-md transition-shadow">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-foreground">{call.query}</span>
                        <Badge variant="outline" className={getSentimentColor(call.sentiment)}>
                          {call.sentiment}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {call.date}
                        </span>
                        <span>Duration: {call.duration}</span>
                        <span className={call.outcome === 'Escalated' ? 'text-red-600 font-medium' : 'text-green-600'}>
                          {call.outcome}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function KnowledgeBaseSection({ sampleData, activeAgent }: { sampleData: boolean; activeAgent: string | null }) {
  const [documents, setDocuments] = useState<Document[]>([])
  const [uploading, setUploading] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (sampleData) {
      setDocuments([
        {
          id: '1',
          name: 'product-catalog-2026.pdf',
          uploadDate: '2026-02-10',
          status: 'ready',
          size: '2.4 MB'
        },
        {
          id: '2',
          name: 'return-policy.docx',
          uploadDate: '2026-02-09',
          status: 'ready',
          size: '156 KB'
        },
        {
          id: '3',
          name: 'warranty-information.pdf',
          uploadDate: '2026-02-08',
          status: 'ready',
          size: '890 KB'
        },
        {
          id: '4',
          name: 'shipping-guidelines.txt',
          uploadDate: '2026-02-12',
          status: 'processing',
          size: '45 KB'
        }
      ])
    } else {
      loadDocuments()
    }
  }, [sampleData])

  const loadDocuments = async () => {
    setLoading(true)
    try {
      const docs = await getDocuments(RAG_ID)
      if (Array.isArray(docs)) {
        setDocuments(docs.map((doc: any) => ({
          id: doc.id ?? doc.file_id ?? Math.random().toString(),
          name: doc.name ?? doc.filename ?? 'Unknown',
          uploadDate: doc.created_at ?? doc.upload_date ?? new Date().toISOString().split('T')[0],
          status: doc.status === 'processing' ? 'processing' : 'ready',
          size: doc.size ?? ''
        })))
      }
    } catch (error) {
      console.error('Failed to load documents:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      await uploadAndTrainDocument(RAG_ID, file)
      await loadDocuments()
    } catch (error) {
      console.error('Upload failed:', error)
    } finally {
      setUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleDelete = async (docId: string) => {
    try {
      await deleteDocuments(RAG_ID, [docId])
      await loadDocuments()
      if (selectedDoc?.id === docId) {
        setSelectedDoc(null)
      }
    } catch (error) {
      console.error('Delete failed:', error)
    }
  }

  const handleRefresh = () => {
    loadDocuments()
  }

  return (
    <div className="space-y-6">
      <Card className="border-border shadow-md">
        <CardHeader>
          <CardTitle className="font-serif">Upload Documents</CardTitle>
          <CardDescription>Add knowledge base documents for the support agent</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer bg-card" onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
            <p className="text-sm font-medium text-foreground mb-1">
              {uploading ? 'Uploading...' : 'Click to upload or drag and drop'}
            </p>
            <p className="text-xs text-muted-foreground">PDF, DOCX, TXT files supported</p>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept=".pdf,.docx,.txt"
              onChange={handleFileUpload}
              disabled={uploading}
            />
          </div>
          {uploading && (
            <div className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Processing document...</span>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-border shadow-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="font-serif">Document Library</CardTitle>
              <CardDescription>{documents.length} documents indexed</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={handleRefresh} disabled={loading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {documents.length === 0 && !sampleData ? (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No documents uploaded</p>
              <p className="text-sm mt-1">Upload documents to build the knowledge base</p>
            </div>
          ) : (
            <ScrollArea className="h-[400px]">
              <div className="space-y-2">
                {documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-3 rounded-lg bg-card border border-border hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <FileText className="h-5 w-5 text-primary flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{doc.name}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                          <span>{doc.uploadDate}</span>
                          {doc.size && <span>{doc.size}</span>}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={doc.status === 'ready' ? 'default' : 'secondary'} className="flex-shrink-0">
                        {doc.status === 'ready' ? (
                          <><CheckCircle className="h-3 w-3 mr-1" /> Ready</>
                        ) : (
                          <><Loader2 className="h-3 w-3 mr-1 animate-spin" /> Processing</>
                        )}
                      </Badge>
                      <Button variant="ghost" size="sm" onClick={() => setSelectedDoc(doc)} className="flex-shrink-0">
                        <Search className="h-4 w-4" />
                      </Button>
                      {!sampleData && (
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(doc.id)} className="flex-shrink-0 text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>

      {selectedDoc && (
        <Card className="border-border shadow-md">
          <CardHeader>
            <CardTitle className="font-serif">Document Preview: {selectedDoc.name}</CardTitle>
            <CardDescription>Indexed content chunks</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[200px]">
              <div className="space-y-2 text-sm text-foreground leading-relaxed">
                <p className="p-3 bg-muted rounded-lg">
                  Sample content chunk 1: Product specifications and warranty information...
                </p>
                <p className="p-3 bg-muted rounded-lg">
                  Sample content chunk 2: Return policy guidelines and procedures...
                </p>
                <p className="p-3 bg-muted rounded-lg">
                  Sample content chunk 3: Shipping options and delivery timeframes...
                </p>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function AgentSettingsSection({ sampleData, activeAgent }: { sampleData: boolean; activeAgent: string | null }) {
  const [greeting, setGreeting] = useState('')
  const [voiceStyle, setVoiceStyle] = useState('professional')
  const [fallbackBehavior, setFallbackBehavior] = useState('escalate')
  const [businessHoursStart, setBusinessHoursStart] = useState('09:00')
  const [businessHoursEnd, setBusinessHoursEnd] = useState('17:00')

  useEffect(() => {
    if (sampleData) {
      setGreeting('Hello! Thank you for contacting our support team. How can I assist you today?')
      setVoiceStyle('professional')
      setFallbackBehavior('escalate')
      setBusinessHoursStart('09:00')
      setBusinessHoursEnd('17:00')
    } else {
      setGreeting('')
      setVoiceStyle('professional')
      setFallbackBehavior('escalate')
      setBusinessHoursStart('09:00')
      setBusinessHoursEnd('17:00')
    }
  }, [sampleData])

  return (
    <div className="space-y-6">
      <Card className="border-border shadow-md">
        <CardHeader>
          <CardTitle className="font-serif">Welcome Message</CardTitle>
          <CardDescription>Customize the agent greeting for customers</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="greeting">Greeting Message</Label>
            <Textarea
              id="greeting"
              placeholder="Enter your custom welcome message..."
              value={greeting}
              onChange={(e) => setGreeting(e.target.value)}
              rows={4}
              className="mt-2 font-sans leading-relaxed"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-border shadow-md">
        <CardHeader>
          <CardTitle className="font-serif">Voice Configuration</CardTitle>
          <CardDescription>Adjust voice style and tone</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="voiceStyle">Voice Style</Label>
            <Select value={voiceStyle} onValueChange={setVoiceStyle}>
              <SelectTrigger id="voiceStyle" className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="friendly">Friendly</SelectItem>
                <SelectItem value="formal">Formal</SelectItem>
                <SelectItem value="casual">Casual</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border shadow-md">
        <CardHeader>
          <CardTitle className="font-serif">Fallback Behavior</CardTitle>
          <CardDescription>What happens when the agent cannot find an answer</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="fallback">Fallback Action</Label>
            <Select value={fallbackBehavior} onValueChange={setFallbackBehavior}>
              <SelectTrigger id="fallback" className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="escalate">Escalate to Human Agent</SelectItem>
                <SelectItem value="callback">Offer Callback</SelectItem>
                <SelectItem value="email">Send Email Form</SelectItem>
                <SelectItem value="retry">Ask for Clarification</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border shadow-md">
        <CardHeader>
          <CardTitle className="font-serif">Business Hours</CardTitle>
          <CardDescription>Set operating hours for the support agent</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="startTime">Start Time</Label>
              <Input
                id="startTime"
                type="time"
                value={businessHoursStart}
                onChange={(e) => setBusinessHoursStart(e.target.value)}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="endTime">End Time</Label>
              <Input
                id="endTime"
                type="time"
                value={businessHoursEnd}
                onChange={(e) => setBusinessHoursEnd(e.target.value)}
                className="mt-2"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ConversationHistorySection({ sampleData, activeAgent }: { sampleData: boolean; activeAgent: string | null }) {
  const [conversations, setConversations] = useState<ConversationRecord[]>([])
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [filterSentiment, setFilterSentiment] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    if (sampleData) {
      setConversations([
        {
          id: '1',
          date: '2026-02-12 14:32',
          duration: '3:45',
          query: 'What is your return policy for electronics?',
          sentiment: 'positive',
          outcome: 'Resolved',
          transcript: 'Customer: What is your return policy for electronics?\nAgent: Our electronics return policy allows returns within 30 days of purchase with original packaging and receipt.\nCustomer: Perfect, thank you!\nAgent: You\'re welcome! Is there anything else I can help you with today?',
          sources: ['return-policy.docx', 'product-catalog-2026.pdf']
        },
        {
          id: '2',
          date: '2026-02-12 14:15',
          duration: '5:12',
          query: 'Where is my order #12345?',
          sentiment: 'neutral',
          outcome: 'Resolved',
          transcript: 'Customer: Where is my order #12345?\nAgent: Let me check that for you. Order #12345 is currently in transit and expected to arrive on February 14th.\nCustomer: Okay, thank you for checking.',
          sources: ['shipping-guidelines.txt']
        },
        {
          id: '3',
          date: '2026-02-12 13:58',
          duration: '2:20',
          query: 'Tell me about the XYZ product specifications',
          sentiment: 'positive',
          outcome: 'Resolved',
          transcript: 'Customer: Tell me about the XYZ product specifications\nAgent: The XYZ product features a 5-year warranty, stainless steel construction, and energy-efficient operation.\nCustomer: Great, that\'s exactly what I needed to know!',
          sources: ['product-catalog-2026.pdf']
        },
        {
          id: '4',
          date: '2026-02-12 13:41',
          duration: '7:33',
          query: 'I need to file a warranty claim',
          sentiment: 'negative',
          outcome: 'Escalated',
          transcript: 'Customer: I need to file a warranty claim for my broken appliance.\nAgent: I\'ll help you with that. Can you provide your purchase date and product serial number?\nCustomer: I don\'t have the serial number right now.\nAgent: Let me connect you with a specialist who can assist with alternative verification methods.',
          sources: ['warranty-information.pdf']
        },
        {
          id: '5',
          date: '2026-02-12 13:22',
          duration: '4:18',
          query: 'I forgot my account password',
          sentiment: 'neutral',
          outcome: 'Resolved',
          transcript: 'Customer: I forgot my account password and can\'t log in.\nAgent: I can help you reset your password. You should receive a reset link at your registered email address shortly.\nCustomer: Got it, thank you!',
          sources: []
        }
      ])
    } else {
      setConversations([])
    }
  }, [sampleData])

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-800 border-green-300'
      case 'negative': return 'bg-red-100 text-red-800 border-red-300'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const filteredConversations = conversations.filter((conv) => {
    const matchesSentiment = filterSentiment === 'all' || conv.sentiment === filterSentiment
    const matchesSearch = searchQuery === '' || conv.query.toLowerCase().includes(searchQuery.toLowerCase()) || conv.outcome.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSentiment && matchesSearch
  })

  return (
    <div className="space-y-6">
      <Card className="border-border shadow-md">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle className="font-serif">Conversation History</CardTitle>
              <CardDescription>{conversations.length} total conversations</CardDescription>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
              <Select value={filterSentiment} onValueChange={setFilterSentiment}>
                <SelectTrigger className="w-32">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="positive">Positive</SelectItem>
                  <SelectItem value="neutral">Neutral</SelectItem>
                  <SelectItem value="negative">Negative</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filteredConversations.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Phone className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No conversations found</p>
              <p className="text-sm mt-1">
                {sampleData ? 'Try adjusting your filters' : 'Enable sample data to see example conversations'}
              </p>
            </div>
          ) : (
            <ScrollArea className="h-[500px]">
              <div className="space-y-3">
                {filteredConversations.map((conv) => (
                  <div key={conv.id} className="border border-border rounded-lg bg-card shadow-sm hover:shadow-md transition-shadow">
                    <div
                      className="p-4 cursor-pointer"
                      onClick={() => setExpandedId(expandedId === conv.id ? null : conv.id)}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm font-medium text-foreground">{conv.query}</span>
                            <Badge variant="outline" className={getSentimentColor(conv.sentiment)}>
                              {conv.sentiment}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {conv.date}
                            </span>
                            <span>Duration: {conv.duration}</span>
                            <span className={conv.outcome === 'Escalated' ? 'text-red-600 font-medium' : 'text-green-600'}>
                              {conv.outcome}
                            </span>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {expandedId === conv.id && (
                      <div className="px-4 pb-4 border-t border-border mt-2 pt-4">
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-semibold text-foreground mb-2">Transcript</h4>
                            <div className="bg-muted rounded-lg p-3 text-sm font-mono leading-relaxed whitespace-pre-wrap">
                              {conv.transcript}
                            </div>
                          </div>
                          {conv.sources && conv.sources.length > 0 && (
                            <div>
                              <h4 className="text-sm font-semibold text-foreground mb-2">Knowledge Base Sources</h4>
                              <div className="flex flex-wrap gap-2">
                                {conv.sources.map((source, idx) => (
                                  <Badge key={idx} variant="secondary" className="flex items-center gap-1">
                                    <FileText className="h-3 w-3" />
                                    {source}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function VoiceCallInterface({ activeAgent }: { activeAgent: string | null }) {
  const [isConnected, setIsConnected] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [transcript, setTranscript] = useState<string[]>([])
  const [thinking, setThinking] = useState(false)

  const wsRef = useRef<WebSocket | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const processorRef = useRef<ScriptProcessorNode | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const nextPlayTimeRef = useRef(0)
  const isMutedRef = useRef(false)

  useEffect(() => {
    isMutedRef.current = isMuted
  }, [isMuted])

  const startCall = async () => {
    setIsConnecting(true)
    setTranscript([])
    setThinking(false)

    try {
      const response = await fetch('https://voice-sip.studio.lyzr.ai/session/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agentId: VOICE_AGENT_ID })
      })

      if (!response.ok) {
        throw new Error('Failed to start session')
      }

      const data = await response.json()
      const wsUrl = data.wsUrl
      const sampleRate = data.audioConfig?.sampleRate ?? 24000

      audioContextRef.current = new AudioContext({ sampleRate })
      nextPlayTimeRef.current = 0

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream

      const source = audioContextRef.current.createMediaStreamSource(stream)
      const processor = audioContextRef.current.createScriptProcessor(4096, 1, 1)
      processorRef.current = processor

      const silentGain = audioContextRef.current.createGain()
      silentGain.gain.value = 0
      silentGain.connect(audioContextRef.current.destination)

      source.connect(processor)
      processor.connect(silentGain)

      processor.onaudioprocess = (e) => {
        if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return
        if (isMutedRef.current) return

        const inputData = e.inputBuffer.getChannelData(0)
        const pcm16 = new Int16Array(inputData.length)
        for (let i = 0; i < inputData.length; i++) {
          const s = Math.max(-1, Math.min(1, inputData[i]))
          pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7fff
        }

        const base64Audio = btoa(String.fromCharCode(...new Uint8Array(pcm16.buffer)))
        wsRef.current.send(JSON.stringify({
          type: 'audio',
          audio: base64Audio,
          sampleRate
        }))
      }

      const ws = new WebSocket(wsUrl)
      wsRef.current = ws

      ws.onopen = () => {
        setIsConnected(true)
        setIsConnecting(false)
      }

      ws.onmessage = async (event) => {
        try {
          const msg = JSON.parse(event.data)

          if (msg.type === 'audio' && msg.audio && audioContextRef.current) {
            const binaryString = atob(msg.audio)
            const len = binaryString.length
            const bytes = new Uint8Array(len)
            for (let i = 0; i < len; i++) {
              bytes[i] = binaryString.charCodeAt(i)
            }

            const pcm16 = new Int16Array(bytes.buffer)
            const float32 = new Float32Array(pcm16.length)
            for (let i = 0; i < pcm16.length; i++) {
              float32[i] = pcm16[i] / (pcm16[i] < 0 ? 0x8000 : 0x7fff)
            }

            const audioBuffer = audioContextRef.current.createBuffer(1, float32.length, sampleRate)
            audioBuffer.getChannelData(0).set(float32)

            const sourceNode = audioContextRef.current.createBufferSource()
            sourceNode.buffer = audioBuffer
            sourceNode.connect(audioContextRef.current.destination)

            const now = audioContextRef.current.currentTime
            const startTime = Math.max(now, nextPlayTimeRef.current)
            sourceNode.start(startTime)
            nextPlayTimeRef.current = startTime + audioBuffer.duration
          } else if (msg.type === 'transcript' && msg.text) {
            setTranscript((prev) => [...prev, `User: ${msg.text}`])
          } else if (msg.type === 'thinking') {
            setThinking(true)
          } else if (msg.type === 'clear') {
            setThinking(false)
          } else if (msg.type === 'error') {
            console.error('Voice error:', msg.message)
          }
        } catch (error) {
          console.error('Message parse error:', error)
        }
      }

      ws.onerror = (error) => {
        console.error('WebSocket error:', error)
        endCall()
      }

      ws.onclose = () => {
        endCall()
      }
    } catch (error) {
      console.error('Failed to start call:', error)
      setIsConnecting(false)
    }
  }

  const endCall = () => {
    if (wsRef.current) {
      wsRef.current.close()
      wsRef.current = null
    }

    if (processorRef.current) {
      processorRef.current.disconnect()
      processorRef.current = null
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }

    if (audioContextRef.current) {
      audioContextRef.current.close()
      audioContextRef.current = null
    }

    nextPlayTimeRef.current = 0
    setIsConnected(false)
    setIsConnecting(false)
    setIsMuted(false)
    setThinking(false)
  }

  const toggleMute = () => {
    setIsMuted((prev) => !prev)
  }

  return (
    <Card className="border-border shadow-md">
      <CardHeader>
        <CardTitle className="font-serif">Voice Call Interface</CardTitle>
        <CardDescription>Test the voice support agent</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-center gap-4 py-8">
          {!isConnected && !isConnecting && (
            <Button onClick={startCall} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Phone className="h-5 w-5 mr-2" />
              Start Call
            </Button>
          )}

          {isConnecting && (
            <Button disabled size="lg">
              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              Connecting...
            </Button>
          )}

          {isConnected && (
            <>
              <Button onClick={toggleMute} variant={isMuted ? 'destructive' : 'secondary'} size="lg">
                {isMuted ? <MicOff className="h-5 w-5 mr-2" /> : <Mic className="h-5 w-5 mr-2" />}
                {isMuted ? 'Unmute' : 'Mute'}
              </Button>
              <Button onClick={endCall} variant="destructive" size="lg">
                <PhoneOff className="h-5 w-5 mr-2" />
                End Call
              </Button>
            </>
          )}
        </div>

        {isConnected && (
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span>Call in progress</span>
              {thinking && <span className="ml-2 italic">(Agent is thinking...)</span>}
            </div>

            <Card className="bg-muted border-border">
              <CardHeader>
                <CardTitle className="text-sm font-medium">Live Transcript</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[200px]">
                  <div className="space-y-2 text-sm font-mono">
                    {transcript.length === 0 ? (
                      <p className="text-muted-foreground italic">Transcript will appear here...</p>
                    ) : (
                      transcript.map((line, idx) => (
                        <p key={idx} className="leading-relaxed">{line}</p>
                      ))
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        )}

        {!isConnected && !isConnecting && (
          <div className="text-center text-sm text-muted-foreground">
            <p>Click "Start Call" to begin voice interaction</p>
            <p className="mt-1">The agent will use the knowledge base to answer questions</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function AgentStatusCard({ activeAgent }: { activeAgent: string | null }) {
  return (
    <Card className="border-border shadow-md">
      <CardHeader>
        <CardTitle className="text-sm font-medium">Agent Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 rounded-lg bg-muted">
            <div className="flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${activeAgent === VOICE_AGENT_ID ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
              <span className="text-sm font-medium">Voice Support Agent</span>
            </div>
            <Badge variant={activeAgent === VOICE_AGENT_ID ? 'default' : 'secondary'} className="text-xs">
              {activeAgent === VOICE_AGENT_ID ? 'Active' : 'Ready'}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Agent ID: {VOICE_AGENT_ID}
          </p>
          <p className="text-xs text-muted-foreground">
            Knowledge Base: {RAG_ID}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

export default function Home() {
  const [sampleData, setSampleData] = useState(false)
  const [activeAgent, setActiveAgent] = useState<string | null>(null)

  return (
    <div style={THEME_VARS} className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-serif font-bold text-foreground tracking-wide">Voice Support Admin</h1>
            <p className="text-muted-foreground mt-2 leading-relaxed">
              Manage your AI-powered customer support system
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Label htmlFor="sample-toggle" className="text-sm font-medium">Sample Data</Label>
            <button
              id="sample-toggle"
              role="switch"
              aria-checked={sampleData}
              onClick={() => setSampleData(!sampleData)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${sampleData ? 'bg-primary' : 'bg-muted'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${sampleData ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          <div className="lg:col-span-3">
            <VoiceCallInterface activeAgent={activeAgent} />
          </div>
          <div>
            <AgentStatusCard activeAgent={activeAgent} />
          </div>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="bg-card border border-border shadow-sm">
            <TabsTrigger value="dashboard" className="font-medium">Dashboard</TabsTrigger>
            <TabsTrigger value="knowledge" className="font-medium">Knowledge Base</TabsTrigger>
            <TabsTrigger value="settings" className="font-medium">Settings</TabsTrigger>
            <TabsTrigger value="history" className="font-medium">Conversation History</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <DashboardSection sampleData={sampleData} activeAgent={activeAgent} />
          </TabsContent>

          <TabsContent value="knowledge" className="space-y-6">
            <KnowledgeBaseSection sampleData={sampleData} activeAgent={activeAgent} />
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <AgentSettingsSection sampleData={sampleData} activeAgent={activeAgent} />
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <ConversationHistorySection sampleData={sampleData} activeAgent={activeAgent} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
