import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Users, Calendar, Shield, Brain, BarChart3, Download } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-green-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-green-800">Neuraq Care</span>
          </div>
          <Button variant="outline" className="border-green-200 text-green-700 hover:bg-green-50 bg-transparent">
            Login
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/90 to-emerald-700/90"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full"></div>
          <div className="absolute top-32 right-20 w-16 h-16 border-2 border-white rounded-lg rotate-45"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 border-2 border-white rounded-full"></div>
          <div className="absolute bottom-32 right-1/3 w-14 h-14 border-2 border-white rounded-lg"></div>
          <Heart className="absolute top-20 right-1/4 w-8 h-8 text-white" />
          <Shield className="absolute bottom-40 left-1/3 w-6 h-6 text-white" />
        </div>

        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Palliative Care
            <br />
            <span className="text-green-200">Makkaraparamba</span>
          </h1>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Revolutionizing Palliative Care with <span className="text-green-200 font-semibold">Therapy</span>,
            Compassionate Healthcare Solutions
          </p>
          <Button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 text-lg rounded-full shadow-lg">
            <Download className="w-5 h-5 mr-2" />
            Install App
          </Button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-green-600">400+</div>
              <div className="text-gray-600">Patients</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-green-600">29,000+</div>
              <div className="text-gray-600">Home Care Visits</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-green-600">300+</div>
              <div className="text-gray-600">Volunteers</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-green-600">2,000+</div>
              <div className="text-gray-600">Reports</div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 px-4 bg-gradient-to-b from-green-50 to-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Key Features</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Everything you need for comprehensive palliative care</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-green-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Real-time Monitoring</h3>
                <p className="text-gray-600 text-sm">Continuous patient health tracking and alerts</p>
              </CardContent>
            </Card>

            <Card className="border-green-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Care Team Coordination</h3>
                <p className="text-gray-600 text-sm">Seamless communication between healthcare providers</p>
              </CardContent>
            </Card>

            <Card className="border-green-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Case Management</h3>
                <p className="text-gray-600 text-sm">Comprehensive patient case tracking and management</p>
              </CardContent>
            </Card>

            <Card className="border-green-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Efficient Scheduling System</h3>
                <p className="text-gray-600 text-sm">Smart appointment and visit scheduling</p>
              </CardContent>
            </Card>

            <Card className="border-green-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">AI Chatbot Assistance</h3>
                <p className="text-gray-600 text-sm">24/7 intelligent support for patients and families</p>
              </CardContent>
            </Card>

            <Card className="border-green-100 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Insightful Reporting Tools</h3>
                <p className="text-gray-600 text-sm">Comprehensive analytics and reporting dashboard</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Innovation Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Transforming Palliative Care Through Innovation</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our journey of blending technology with compassionate care
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Revolutionizing Patient Care</h3>
              <p className="text-gray-600 mb-6">
                Our innovative approach combines cutting-edge technology with the human touch. We've developed a
                comprehensive platform that streamlines patient care, enabling healthcare providers to focus on what
                matters most - providing compassionate, personalized care to those who need it.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">Workflow coaching by Dr. P. and Automated Feedback System</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-8 h-64 flex items-center justify-center">
              <div className="text-center">
                <Heart className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <p className="text-green-700 font-medium">Patient Care Innovation</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Recognizing Excellence</h3>
              <p className="text-gray-600 mb-6">
                Our team's dedication has been recognized by leading organizations in the healthcare industry. From
                innovative technology solutions to exceptional patient care, we continue to set new standards in
                palliative care delivery.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">Received numerous for impactful healthcare contribution</span>
                </div>
              </div>
            </div>
            <div className="lg:order-1">
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-8 h-64 flex items-center justify-center">
                <div className="text-center">
                  <Badge className="bg-green-600 text-white px-4 py-2 text-lg mb-4">Excellence Award</Badge>
                  <p className="text-green-700 font-medium">Healthcare Innovation Recognition</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-800 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">Neuraq Care</span>
          </div>
          <p className="text-green-200 mb-4">Compassionate palliative care solutions for better patient outcomes</p>
          <div className="text-green-300 text-sm">© 2024 Palliative Care Makkaraparamba. All rights reserved.</div>
        </div>
      </footer>
    </div>
  )
}
