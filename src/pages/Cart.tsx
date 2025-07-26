import Header from "@/components/Header";
import { ArrowLeft, ShoppingCart, Plus, Minus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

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

// Sample cart items (this would normally come from state management)
const cartItems = [
  { id: 1, product: testProducts[0], quantity: 1 },
  { id: 4, product: testProducts[3], quantity: 1 },
];

const Cart = () => {
  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const serviceFee = 15; // Mobile service fee
  const total = subtotal + serviceFee;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Page Header */}
      <div className="pt-20 pb-8 bg-gradient-primary">
        <div className="container mx-auto px-6">
          <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center space-x-3 mb-4">
            <ShoppingCart className="h-8 w-8 text-white" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">Your Cart</h1>
          </div>
          <p className="text-xl text-white/90 max-w-2xl">
            Review your selected tests and proceed to checkout
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Cart Items ({cartItems.length})</h2>
            
            {cartItems.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <ShoppingCart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
                  <p className="text-muted-foreground mb-6">Add some tests to get started</p>
                  <Button asChild>
                    <Link to="/services">Browse Tests</Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{item.product.name}</h3>
                          <p className="text-muted-foreground text-sm mb-2">{item.product.description}</p>
                          <span className="inline-block bg-muted px-2 py-1 rounded-md text-xs">
                            {item.product.category}
                          </span>
                        </div>
                        <div className="text-right ml-4">
                          <p className="font-bold text-lg">${item.product.price}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center space-x-3">
                          <Button variant="outline" size="icon" className="h-8 w-8">
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <Button variant="outline" size="icon" className="h-8 w-8">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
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
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mobile Service Fee</span>
                    <span>${serviceFee.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-3">
                  <Button className="w-full" size="lg">
                    Proceed to Checkout
                  </Button>
                  <Button variant="outline" className="w-full" asChild>
                    <Link to="/services">Continue Shopping</Link>
                  </Button>
                </CardFooter>
              </Card>

              {/* Service Info */}
              <Card className="mt-6">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">Mobile Testing Service</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Tests performed at your location</li>
                    <li>• Professional lab technicians</li>
                    <li>• Results within 24-48 hours</li>
                    <li>• Convenient scheduling</li>
                  </ul>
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