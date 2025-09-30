import { ShoppingCart, Plus, Minus, Trash2, CheckCircle, Clock, Shield, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";

// Sample test products with pricing
const testProducts = [
  {
    id: 1,
    name: "Complete Blood Count (CBC)",
    description: "Comprehensive blood analysis including red cells, white cells, and platelets",
    price: 45,
    category: "Lab Tests"
  },
  {
    id: 2,
    name: "Lipid Profile",
    description: "Cholesterol and triglyceride levels assessment",
    price: 35,
    category: "Lab Tests"
  },
  {
    id: 3,
    name: "Liver Function Test",
    description: "Comprehensive liver health assessment",
    price: 50,
    category: "Lab Tests"
  },
  {
    id: 4,
    name: "X-Ray Chest",
    description: "Digital chest X-ray imaging at your location",
    price: 85,
    category: "Imaging"
  },
  {
    id: 5,
    name: "ECG",
    description: "Electrocardiogram heart rhythm analysis",
    price: 40,
    category: "Imaging"
  },
  {
    id: 6,
    name: "Specialist Referral",
    description: "Connection to specialist consultation network",
    price: 25,
    category: "Referral"
  }
];

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    { id: 1, product: testProducts[0], quantity: 1 },
    { id: 4, product: testProducts[3], quantity: 1 },
  ]);

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(itemId);
      return;
    }
    setCartItems(cartItems.map(item => 
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (itemId) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const serviceFee = 15; // Mobile service fee
  const total = subtotal + serviceFee;

  const features = [
    {
      icon: CheckCircle,
      title: "Professional Service",
      description: "Certified technicians at your location"
    },
    {
      icon: Clock,
      title: "Quick Results",
      description: "Get results within 24-48 hours"
    },
    {
      icon: Shield,
      title: "Secure & Safe",
      description: "Complete safety protocols followed"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header would go here */}
      
      {/* Enhanced Page Header */}
      <div className="pt-20 pb-16 bg-gradient-to-br from-emerald-600 via-teal-700 to-cyan-800 relative overflow-hidden">
        {/* Background Animation Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-40 h-40 bg-white rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-10 right-20 w-60 h-60 bg-white rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-40 right-10 w-24 h-24 bg-white rounded-full blur-xl animate-pulse delay-500"></div>
        </div>

        {/* Medical Icons Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='white'%3E%3Cpath d='M20 20h10v10h-10V20zm0-10h10v10h-10V10z'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '80px 80px',
            }}
          ></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="transform transition-all duration-1000 ease-out animate-in fade-in slide-in-from-bottom-8">
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
                <ShoppingCart className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight">
                Your Cart
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl leading-relaxed">
              Review your selected tests and schedule your convenient home service
            </p>
          </div>
        </div>
      </div>

      {/* Service Features */}
      <div className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="border-medical/20 hover:shadow-elegant transition-shadow text-center">
                <CardContent className="p-6">
                  <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-4 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Cart Items */}
          <div className="xl:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold">Cart Items</h2>
              <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white px-4 py-2 rounded-full text-sm font-semibold">
                {cartItems.length} {cartItems.length === 1 ? 'Item' : 'Items'}
              </div>
            </div>
            
            {cartItems.length === 0 ? (
              <Card className="border-medical/20 shadow-elegant">
                <CardContent className="text-center py-16">
                  <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-6 rounded-3xl w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                    <ShoppingCart className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">Your cart is empty</h3>
                  <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                    Start by adding some medical tests to your cart and we'll bring professional healthcare to your doorstep
                  </p>
                  <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800">
                    Browse Tests
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <Card key={item.id} className="border-medical/20 hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-8">
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="font-bold text-xl mb-2">{item.product.name}</h3>
                              <p className="text-muted-foreground mb-3 leading-relaxed">{item.product.description}</p>
                              <span className="inline-block bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-semibold">
                                {item.product.category}
                              </span>
                            </div>
                            <div className="text-right lg:hidden">
                              <p className="font-bold text-2xl text-emerald-600">${item.product.price}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="lg:text-right lg:ml-6">
                          <p className="font-bold text-2xl text-emerald-600 mb-4 hidden lg:block">${item.product.price}</p>
                          
                          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
                            <div className="flex items-center justify-center lg:justify-end space-x-3 bg-muted/50 rounded-lg p-2">
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="h-10 w-10 p-0 hover:bg-red-50 hover:border-red-200"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="w-12 text-center font-bold text-lg">{item.quantity}</span>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="h-10 w-10 p-0 hover:bg-emerald-50 hover:border-emerald-200"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                            
                            <div className="flex items-center justify-between sm:justify-center lg:justify-end space-x-4">
                              <span className="font-bold text-xl">
                                ${(item.product.price * item.quantity).toFixed(2)}
                              </span>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-10 w-10 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                                onClick={() => removeItem(item.id)}
                              >
                                <Trash2 className="h-5 w-5" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          {cartItems.length > 0 && (
            <div className="space-y-6">
              <Card className="border-medical/20 shadow-elegant sticky top-6">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl flex items-center">
                    <Star className="h-6 w-6 mr-2 text-emerald-600" />
                    Order Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg">Subtotal</span>
                      <span className="text-lg font-semibold">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-lg">Mobile Service Fee</span>
                      <span className="text-lg font-semibold">${serviceFee.toFixed(2)}</span>
                    </div>
                    <Separator className="my-4" />
                    <div className="flex justify-between items-center bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-lg">
                      <span className="text-xl font-bold">Total</span>
                      <span className="text-2xl font-bold text-emerald-600">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-4 pt-6">
                  <Button className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800">
                    Proceed to Checkout
                  </Button>
                  <Button variant="outline" className="w-full h-12 text-lg">
                    Continue Shopping
                  </Button>
                </CardFooter>
              </Card>

              {/* Service Info */}
              <Card className="border-medical/20 shadow-elegant">
                <CardContent className="p-6">
                  <h4 className="font-bold text-lg mb-4 text-emerald-700">Mobile Testing Service</h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">Professional tests at your location</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">Certified lab technicians</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">Results within 24-48 hours</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">Flexible scheduling options</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Satisfaction Guarantee */}
              <Card className="border-medical/20 bg-gradient-to-br from-emerald-50 to-teal-50">
                <CardContent className="p-6 text-center">
                  <Shield className="h-12 w-12 text-emerald-600 mx-auto mb-3" />
                  <h4 className="font-bold text-lg mb-2">100% Satisfaction Guarantee</h4>
                  <p className="text-sm text-muted-foreground">
                    We're committed to providing excellent service. Not satisfied? We'll make it right.
                  </p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;