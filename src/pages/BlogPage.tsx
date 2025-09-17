import React, { useState } from 'react';
import { Search, Calendar, User, Clock, Tag, ChevronRight, ArrowRight, TrendingUp, Star } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router-dom';

const featuredPost = {
  id: 1,
  title: 'The Art of Sustainable Furniture Design: Crafting with Purpose',
  excerpt: 'Discover how modern furniture makers are revolutionizing the industry with eco-friendly practices, sustainable materials, and timeless designs that honor both craftsmanship and environmental responsibility.',
  content: 'In an era where environmental consciousness meets artistic expression, furniture design has evolved into something far more meaningful than mere functionality...',
  image: 'https://images.unsplash.com/photo-1696761868245-3e96dfb8620b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmdXJuaXR1cmUlMjB3b3Jrc2hvcCUyMGNyYWZ0c21hbnNoaXB8ZW58MXx8fHwxNzU3ODQ1NDg5fDA&ixlib=rb-4.1.0&q=80&w=1080',
  author: 'Sarah Chen',
  authorImage: 'https://images.unsplash.com/photo-1494790108755-2616b9db6d23?w=100&h=100&fit=crop&crop=face',
  date: '2024-01-15',
  readTime: '8 min read',
  category: 'Sustainability',
  tags: ['Eco-Friendly', 'Design', 'Craftsmanship'],
  featured: true
};

const blogPosts = [
  {
    id: 2,
    title: 'Choosing the Perfect Wood: A Guide to Hardwood Selection',
    excerpt: 'Understanding the characteristics of different wood species and how to choose the right one for your furniture project.',
    image: 'https://images.unsplash.com/photo-1724026502211-ff953e813194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Marcus Thornfield',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    date: '2024-01-12',
    readTime: '6 min read',
    category: 'Materials',
    tags: ['Wood', 'Selection', 'Guide']
  },
  {
    id: 3,
    title: 'Small Space, Big Style: Maximizing Your Living Area',
    excerpt: 'Creative furniture solutions and design tips for making the most of compact living spaces without sacrificing style.',
    image: 'https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzU3NzkyNzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Elena Rodriguez',
    authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    date: '2024-01-10',
    readTime: '5 min read',
    category: 'Interior Design',
    tags: ['Small Space', 'Design Tips', 'Living Room']
  },
  {
    id: 4,
    title: 'The Renaissance of Handcrafted Furniture',
    excerpt: 'Why traditional woodworking techniques are making a comeback in our digital age and what it means for furniture quality.',
    image: 'https://images.unsplash.com/photo-1552252662-5645195d14d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXJuaXR1cmUlMjBkZXNpZ24lMjBjb25zdWx0YXRpb24lMjBzZXJ2aWNlfGVufDF8fHx8MTc1Nzg0NTUwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'David Mitchell',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    date: '2024-01-08',
    readTime: '7 min read',
    category: 'Craftsmanship',
    tags: ['Handcrafted', 'Traditional', 'Quality']
  },
  {
    id: 5,
    title: 'Color Psychology in Furniture Design',
    excerpt: 'How different colors and finishes can influence mood and create the perfect atmosphere in your home.',
    image: 'https://images.unsplash.com/photo-1680503146476-abb8c752e1f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWRyb29tJTIwZnVybml0dXJlJTIwZGVzaWdufGVufDF8fHx8MTc1Nzg0NTQ5NHww&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Sarah Chen',
    authorImage: 'https://images.unsplash.com/photo-1494790108755-2616b9db6d23?w=100&h=100&fit=crop&crop=face',
    date: '2024-01-05',
    readTime: '4 min read',
    category: 'Design Psychology',
    tags: ['Color', 'Psychology', 'Mood']
  },
  {
    id: 6,
    title: 'Maintaining Your Wooden Furniture: A Seasonal Guide',
    excerpt: 'Essential care tips to keep your wooden furniture looking beautiful and lasting for generations.',
    image: 'https://images.unsplash.com/photo-1743793055775-3c07ab847ad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZGluaW5nJTIwcm9vbSUyMGZ1cm5pdHVyZXxlbnwxfHx8fDE3NTc3NDI1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Marcus Thornfield',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    date: '2024-01-03',
    readTime: '6 min read',
    category: 'Care & Maintenance',
    tags: ['Maintenance', 'Wood Care', 'Tips']
  },
  {
    id: 7,
    title: 'The Future of Furniture: Technology Meets Tradition',
    excerpt: 'Exploring how innovative technologies are enhancing traditional furniture making without losing the human touch.',
    image: 'https://images.unsplash.com/photo-1750306957820-f778b67c4e13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBmdXJuaXR1cmUlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU3ODI4ODgyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Elena Rodriguez',
    authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    date: '2024-01-01',
    readTime: '9 min read',
    category: 'Innovation',
    tags: ['Technology', 'Future', 'Innovation']
  }
];

const categories = [
  { name: 'All Posts', count: 7, slug: 'all' },
  { name: 'Sustainability', count: 1, slug: 'sustainability' },
  { name: 'Materials', count: 1, slug: 'materials' },
  { name: 'Interior Design', count: 2, slug: 'interior-design' },
  { name: 'Craftsmanship', count: 2, slug: 'craftsmanship' },
  { name: 'Care & Maintenance', count: 1, slug: 'care-maintenance' }
];

const popularTags = [
  'Eco-Friendly', 'Design', 'Wood', 'Handcrafted', 'Small Space', 'Quality', 'Color', 'Maintenance', 'Technology', 'Tips'
];

const recentPosts = blogPosts.slice(0, 4);

export function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredPosts, setFilteredPosts] = useState(blogPosts);

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    if (category === 'all') {
      setFilteredPosts(blogPosts);
    } else {
      setFilteredPosts(blogPosts.filter(post => 
        post.category.toLowerCase().includes(category.toLowerCase()) ||
        post.category.toLowerCase().replace(' & ', '-').replace(' ', '-') === category
      ));
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query === '') {
      if (selectedCategory === 'all') {
        setFilteredPosts(blogPosts);
      } else {
        handleCategoryFilter(selectedCategory);
      }
    } else {
      const searchResults = blogPosts.filter(post =>
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(query.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      );
      setFilteredPosts(searchResults);
    }
  };

  return (
    <div className="bg-[#FEFEFE] min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-[#F5F1EB]/30 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-[#6B6B6B] hover:text-[#8B4513]">Home</Link>
            <ChevronRight className="w-4 h-4 text-[#6B6B6B]" />
            <span className="text-[#3A3A3A]">Blog</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#8B4513] text-white">
              <TrendingUp className="w-4 h-4 mr-2" />
              Latest Insights
            </Badge>
            <h1 className="mb-6">WoodenWhisper Blog</h1>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto mb-8">
              Discover expert insights, design inspiration, and craftsmanship stories from the world of fine furniture making.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <Input
                type="text"
                placeholder="Search articles, tips, and inspiration..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 pr-4 py-3"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B6B6B]" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-[#F5F1EB]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-[#8B4513]" />
              <h2>Featured Article</h2>
            </div>
          </div>
          
          <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 group">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto overflow-hidden">
                <ImageWithFallback
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-[#8B4513] text-white">Featured</Badge>
                </div>
              </div>
              <CardContent className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <Badge variant="secondary">{featuredPost.category}</Badge>
                  <div className="flex items-center gap-2 text-sm text-[#6B6B6B]">
                    <Calendar className="w-4 h-4" />
                    {new Date(featuredPost.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#6B6B6B]">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime}
                  </div>
                </div>
                
                <h3 className="mb-4 group-hover:text-[#8B4513] transition-colors">
                  {featuredPost.title}
                </h3>
                
                <p className="text-[#6B6B6B] mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ImageWithFallback
                      src={featuredPost.authorImage}
                      alt={featuredPost.author}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-sm">{featuredPost.author}</div>
                      <div className="text-xs text-[#6B6B6B]">Author</div>
                    </div>
                  </div>
                  
                  <Button className="bg-[#8B4513] hover:bg-[#7A3F12] text-white">
                    Read Article
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-8">
              <h2>Latest Articles</h2>
              <div className="text-sm text-[#6B6B6B]">
                Showing {filteredPosts.length} articles
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer">
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-white/90">
                        {post.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-3 text-sm text-[#6B6B6B]">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(post.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </div>
                    </div>
                    
                    <h3 className="mb-3 group-hover:text-[#8B4513] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-[#6B6B6B] mb-4 text-sm leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <ImageWithFallback
                          src={post.authorImage}
                          alt={post.author}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <span className="text-sm font-medium">{post.author}</span>
                      </div>
                      
                      <Button variant="ghost" size="sm" className="text-[#8B4513] hover:text-[#7A3F12]">
                        Read More
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mt-4">
                      {post.tags.slice(0, 2).map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-16">
                <h3 className="mb-4">No articles found</h3>
                <p className="text-[#6B6B6B] mb-6">Try adjusting your search or selecting a different category.</p>
                <Button onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setFilteredPosts(blogPosts);
                }}>
                  Show All Articles
                </Button>
              </div>
            )}

            {/* Load More Button */}
            {filteredPosts.length > 0 && (
              <div className="text-center mt-12">
                <Button variant="outline" size="lg" className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white">
                  Load More Articles
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Categories */}
            <Card>
              <CardHeader>
                <h3>Categories</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                {categories.map((category) => (
                  <button
                    key={category.slug}
                    onClick={() => handleCategoryFilter(category.slug)}
                    className={`flex items-center justify-between w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.slug 
                        ? 'bg-[#8B4513] text-white' 
                        : 'hover:bg-[#F5F1EB] text-[#6B6B6B]'
                    }`}
                  >
                    <span>{category.name}</span>
                    <Badge variant="secondary" className={`text-xs ${
                      selectedCategory === category.slug ? 'bg-white/20 text-white' : ''
                    }`}>
                      {category.count}
                    </Badge>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Popular Tags */}
            <Card>
              <CardHeader>
                <h3>Popular Tags</h3>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag) => (
                    <Button
                      key={tag}
                      variant="outline"
                      size="sm"
                      className="text-xs hover:bg-[#8B4513] hover:text-white hover:border-[#8B4513]"
                      onClick={() => handleSearch(tag)}
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Posts */}
            <Card>
              <CardHeader>
                <h3>Recent Posts</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentPosts.map((post) => (
                  <div key={post.id} className="flex gap-3 group cursor-pointer">
                    <ImageWithFallback
                      src={post.image}
                      alt={post.title}
                      className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium line-clamp-2 group-hover:text-[#8B4513] transition-colors">
                        {post.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1 text-xs text-[#6B6B6B]">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card className="bg-[#F5F1EB]/50">
              <CardHeader>
                <h3>Stay Updated</h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#6B6B6B] mb-4">
                  Get the latest furniture insights, design tips, and exclusive content delivered to your inbox.
                </p>
                <div className="space-y-3">
                  <Input placeholder="Enter your email" />
                  <Button className="w-full bg-[#8B4513] hover:bg-[#7A3F12] text-white">
                    Subscribe
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}