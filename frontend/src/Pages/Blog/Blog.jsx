import React, { useState } from "react";
import { FaSearch, FaClock, FaUser } from "react-icons/fa";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// Mock blog data
const blogPosts = [
    {
        id: 1,
        title: "The Future of Sustainable Electronics",
        excerpt: "Discover how eco-friendly technology is shaping the future of consumer electronics...",
        category: "Technology",
        author: "Alex Chen",
        date: "Oct 21, 2025",
        readTime: "5 min read",
        image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80",
        featured: true
    },
    {
        id: 2,
        title: "Best Budget Gaming Laptops 2025",
        excerpt: "A comprehensive guide to finding the perfect gaming laptop without breaking the bank...",
        category: "Gaming",
        author: "Sarah Johnson",
        date: "Oct 20, 2025",
        readTime: "8 min read",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        title: "Smart Home Essentials Guide",
        excerpt: "Everything you need to know about building your smart home ecosystem...",
        category: "Smart Home",
        author: "Mike Wilson",
        date: "Oct 19, 2025",
        readTime: "6 min read",
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80"
    },
    {
        id: 4,
        title: "Wireless Earbuds Comparison",
        excerpt: "Detailed analysis of the latest wireless earbuds in the market...",
        category: "Audio",
        author: "Emma Davis",
        date: "Oct 18, 2025",
        readTime: "7 min read",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80"
    },
    {
        id: 5,
        title: "Mobile Photography Tips",
        excerpt: "Professional photography techniques for smartphone users...",
        category: "Photography",
        author: "Chris Lee",
        date: "Oct 17, 2025",
        readTime: "4 min read",
        image: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&q=80"
    },
    {
        id: 6,
        title: "5G Technology Explained",
        excerpt: "Understanding the impact of 5G on modern communications...",
        category: "Technology",
        author: "Diana Park",
        date: "Oct 16, 2025",
        readTime: "6 min read",
        image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80"
    }
];

const categories = ["All", "Technology", "Gaming", "Smart Home", "Audio", "Photography"];

const Blog = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    // Filter posts based on category and search query
    const filteredPosts = blogPosts.filter(post => {
        const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const featuredPost = blogPosts.find(post => post.featured);
    const regularPosts = filteredPosts.filter(post => !post.featured);

    return (
        <div className="bg-gray-50 min-h-screen pb-12">
            {/* Hero Section with Featured Post */}
            <div className="bg-white border-b">
                <div className="container mx-auto px-4 py-12">
                    <h1 className="text-4xl font-bold text-center mb-8">Our Blog</h1>

                    {/* Search Bar */}
                    <div className="max-w-xl mx-auto mb-12 relative">
                        <input
                            type="text"
                            placeholder="Search articles..."
                            className="w-full px-4 py-3 pl-12 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>

                    {/* Category Filters */}
                    <div className="mb-12 max-w-4xl mx-auto px-4">
                        <Slider {...{
                            dots: false,
                            infinite: true,
                            speed: 2000,
                            slidesToShow: 4,
                            slidesToScroll: 1,
                            autoplay: true,
                            autoplaySpeed: 5000,
                            responsive: [
                                {
                                    breakpoint: 768,
                                    settings: {
                                        slidesToShow: 3,
                                    }
                                },
                                {
                                    breakpoint: 640,
                                    settings: {
                                        slidesToShow: 2,
                                    }
                                }
                            ]
                        }}>
                            {categories.map(category => (
                                <div key={category} className="px-2">
                                    <button
                                        onClick={() => setSelectedCategory(category)}
                                        className={`w-full px-4 py-2 rounded-full transition-colors ${selectedCategory === category
                                                ? "bg-black text-white"
                                                : "bg-gray-100 hover:bg-gray-200"
                                            }`}
                                    >
                                        {category}
                                    </button>
                                </div>
                            ))}
                        </Slider>
                    </div>

                    {/* Featured Post */}
                    {featuredPost && (
                        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-12">
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="h-64 md:h-full">
                                    <img
                                        src={featuredPost.image}
                                        alt={featuredPost.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-3 md:p-8">
                                    <span className="text-blue-600 font-semibold">{featuredPost.category}</span>
                                    <h2 className="text-2xl font-bold mt-2 mb-4">{featuredPost.title}</h2>
                                    <p className="text-gray-600 mb-6">{featuredPost.excerpt}</p>
                                    <div className="flex items-center text-sm text-gray-500 gap-4">
                                        <span className="flex items-center gap-2">
                                            <FaUser />
                                            {featuredPost.author}
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <FaClock />
                                            {featuredPost.readTime}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Regular Posts Grid */}
            <div className="container mx-auto px-4">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                    {regularPosts.map(post => (
                        <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
                            <div className="h-48 overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <div className="p-3 md:p-5">
                                <span className="text-blue-600 font-semibold text-sm">{post.category}</span>
                                <h3 className="font-bold text-xl mt-2 mb-3">{post.title}</h3>
                                <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
                                <div className="flex items-center text-sm text-gray-500 gap-4">
                                    <span className="flex items-center gap-2">
                                        <FaUser />
                                        {post.author}
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <FaClock />
                                        {post.readTime}
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blog;