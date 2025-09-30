import Header from "@/components/Header";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const NewsUpdates = () => {
  const featuredNews = {
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    category: "Company News",
    title: "Call2Lab Expands Operations to 5 New Cities Across East Africa",
    excerpt: "As part of our commitment to making healthcare accessible to all, we're proud to announce our expansion into 5 new strategic locations across Somalia, Kenya, and Ethiopia.",
    date: "December 15, 2024",
    readTime: "3 min read"
  };

  const newsArticles = [
    {
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Innovation",
      title: "Introducing AI-Powered Diagnostic Analysis",
      excerpt: "Revolutionary AI technology now assists our laboratory professionals in delivering faster, more accurate diagnostic results.",
      date: "December 10, 2024",
      readTime: "4 min read"
    },
    {
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Partnership",
      title: "Strategic Partnership with Leading European Medical Centers",
      excerpt: "New collaborations with hospitals in UK, Turkey, and Germany enhance our referral services for specialized treatments.",
      date: "November 28, 2024",
      readTime: "5 min read"
    },
    {
      image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Achievement",
      title: "Call2Lab Achieves ISO 15189 Certification",
      excerpt: "International recognition for our laboratory quality management systems and technical competence.",
      date: "November 20, 2024",
      readTime: "3 min read"
    },
    {
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Community Impact",
      title: "Free Health Screenings Reach 10,000 Patients",
      excerpt: "Our community outreach program provides free basic health screenings to underserved populations across East Africa.",
      date: "November 15, 2024",
      readTime: "4 min read"
    },
    {
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Technology",
      title: "Mobile App Launch: Healthcare at Your Fingertips",
      excerpt: "Our new mobile application makes booking tests, viewing results, and managing health records easier than ever.",
      date: "October 30, 2024",
      readTime: "3 min read"
    },
    {
      image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      category: "Awards",
      title: "Healthcare Innovation Award Winner 2024",
      excerpt: "Recognized by the East African Healthcare Association for outstanding innovation in medical service delivery.",
      date: "October 15, 2024",
      readTime: "2 min read"
    }
  ];

  const pressReleases = [
    {
      title: "Call2Lab Partners with WHO for Regional Health Initiative",
      date: "December 8, 2024",
      summary: "Collaboration to strengthen healthcare infrastructure across East Africa"
    },
    {
      title: "Q3 2024 Results: 40% Growth in Patient Services",
      date: "November 1, 2024", 
      summary: "Record-breaking quarter demonstrates growing trust in our services"
    },
    {
      title: "New Research Facility Opens in Nairobi",
      date: "October 20, 2024",
      summary: "State-of-the-art R&D center to advance medical testing technology"
    }
  ];

  const categories = ["All", "Company News", "Innovation", "Partnership", "Achievement", "Community Impact", "Technology", "Awards"];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <div className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="News and updates"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 via-teal-800/85 to-cyan-900/90"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
              News & Updates
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Stay informed about our latest developments, partnerships, and healthcare innovations
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            
            {/* Featured News */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Featured Story
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto"></div>
              </div>

              <Card className="overflow-hidden border-0 shadow-2xl">
                <div className="lg:flex">
                  <div className="lg:w-3/5">
                    <img
                      src={featuredNews.image}
                      alt={featuredNews.title}
                      className="w-full h-64 lg:h-96 object-cover"
                    />
                  </div>
                  <div className="lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center">
                    <div className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium mb-4 self-start">
                      {featuredNews.category}
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-gray-900">
                      {featuredNews.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {featuredNews.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                      <span>{featuredNews.date}</span>
                      <span>{featuredNews.readTime}</span>
                    </div>
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white self-start">
                      Read Full Story
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* Category Filter */}
            <div className="mb-12">
              <div className="flex flex-wrap gap-3 justify-center">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={category === "All" ? "default" : "outline"}
                    className={`${category === "All" 
                      ? "bg-emerald-600 hover:bg-emerald-700 text-white" 
                      : "border-emerald-600 text-emerald-600 hover:bg-emerald-50"
                    } px-4 py-2 rounded-full transition-all duration-200`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* News Grid */}
            <div className="mb-20 lg:mb-32">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {newsArticles.map((article, index) => (
                  <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
                    <div className="relative">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-48 lg:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute top-4 left-4">
                        <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                          {article.category}
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-lg lg:text-xl font-bold mb-3 text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-3">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                        <span>{article.date}</span>
                        <span>{article.readTime}</span>
                      </div>
                      <Button variant="outline" size="sm" className="w-full border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white">
                        Read More
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Press Releases */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                  Press Releases
                </h2>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Official announcements and corporate communications
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                {pressReleases.map((release, index) => (
                  <div key={index} className={`p-6 lg:p-8 hover:bg-gray-50 transition-colors ${index !== pressReleases.length - 1 ? 'border-b border-gray-200' : ''}`}>
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg lg:text-xl font-semibold mb-2 text-gray-900 hover:text-emerald-600 transition-colors">
                          {release.title}
                        </h3>
                        <p className="text-gray-600 mb-3 lg:mb-0">{release.summary}</p>
                      </div>
                      <div className="flex items-center space-x-4 lg:ml-8">
                        <span className="text-sm text-gray-500">{release.date}</span>
                        <Button variant="outline" size="sm" className="border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white">
                          Download PDF
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Newsletter signup"
                className="w-full h-80 lg:h-96 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-teal-900/90 rounded-2xl"></div>
              
              <div className="absolute inset-0 flex items-center justify-center p-6 lg:p-12">
                <div className="text-center text-white max-w-4xl">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">
                    Stay Updated with Call2Lab
                  </h3>
                  <p className="text-lg lg:text-xl text-white/90 mb-8 leading-relaxed">
                    Subscribe to our newsletter for the latest news, health tips, and updates on our expanding services across East Africa.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-8">
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 border-0 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                    <Button className="bg-white text-emerald-700 hover:bg-gray-100 font-semibold px-6 py-3">
                      Subscribe
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    <div className="text-center">
                      <div className="text-2xl lg:text-3xl font-bold text-white mb-2">15K+</div>
                      <div className="text-white/80 text-sm lg:text-base">Newsletter Subscribers</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl lg:text-3xl font-bold text-white mb-2">Monthly</div>
                      <div className="text-white/80 text-sm lg:text-base">Health Tips</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl lg:text-3xl font-bold text-white mb-2">First</div>
                      <div className="text-white/80 text-sm lg:text-base">Access to News</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl lg:text-3xl font-bold text-white mb-2">Free</div>
                      <div className="text-white/80 text-sm lg:text-base">Always</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsUpdates;