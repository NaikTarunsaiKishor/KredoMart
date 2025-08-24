import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, Star, ArrowRight, Download, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const OrderSuccess = () => {
  const location = useLocation();
  const { orderTotal = 0, orderId = 'FH123456' } = location.state || {};

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-success/5 to-primary/5">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          {/* Success Icon and Message */}
          <div className="text-center mb-12 animate-bounce-in">
            <div className="w-24 h-24 bg-success rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gradient mb-4">Order Confirmed!</h1>
            <p className="text-xl text-muted-foreground mb-2">
              Thank you for your purchase from FashionHub
            </p>
            <p className="text-muted-foreground">
              Your order #{orderId} has been successfully placed
            </p>
          </div>

          {/* Order Details Card */}
          <Card className="card-elegant p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">Order Details</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Order ID:</span>
                    <span className="font-mono font-medium">{orderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Order Date:</span>
                    <span>{new Date().toLocaleDateString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Amount:</span>
                    <span className="font-semibold text-lg">{formatPrice(orderTotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment Status:</span>
                    <span className="text-success font-medium">Confirmed</span>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">Delivery Information</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Estimated Delivery:</span>
                    <span className="font-medium">{estimatedDelivery.toLocaleDateString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery Method:</span>
                    <span>Standard Shipping</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tracking:</span>
                    <span className="text-primary">Available Soon</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Order Timeline */}
          <Card className="card-elegant p-6 mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">Order Status</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">Order Confirmed</p>
                  <p className="text-sm text-muted-foreground">Your order has been received and confirmed</p>
                </div>
                <span className="text-sm text-success">Completed</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Package className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">Processing</p>
                  <p className="text-sm text-muted-foreground">Your order is being prepared for shipment</p>
                </div>
                <span className="text-sm text-primary">In Progress</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-muted border-2 border-border rounded-full flex items-center justify-center">
                  <Truck className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-muted-foreground">Shipped</p>
                  <p className="text-sm text-muted-foreground">Your order is on the way</p>
                </div>
                <span className="text-sm text-muted-foreground">Pending</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-muted border-2 border-border rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-muted-foreground">Delivered</p>
                  <p className="text-sm text-muted-foreground">Order delivered to your address</p>
                </div>
                <span className="text-sm text-muted-foreground">Pending</span>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <Button className="btn-hero h-12" asChild>
              <Link to="/profile">
                <Package className="w-4 h-4 mr-2" />
                Track Your Order
              </Link>
            </Button>
            
            <Button variant="outline" className="btn-outline-primary h-12">
              <Download className="w-4 h-4 mr-2" />
              Download Invoice
            </Button>
          </div>

          {/* Additional Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Button variant="outline" className="h-12">
              <Share2 className="w-4 h-4 mr-2" />
              Share Order
            </Button>
            
            <Button variant="outline" className="h-12" asChild>
              <Link to="/">
                Continue Shopping
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            
            <Button variant="outline" className="h-12">
              <Star className="w-4 h-4 mr-2" />
              Rate Experience
            </Button>
          </div>

          {/* What's Next */}
          <Card className="card-elegant p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">What happens next?</h2>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <p>You'll receive an email confirmation with your order details and tracking information.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <p>We'll send you SMS updates about your order status and delivery schedule.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <p>Our delivery partner will contact you before delivery to confirm your availability.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <p>After delivery, you can rate your experience and help others make better choices.</p>
              </div>
            </div>
          </Card>

          {/* Customer Support */}
          <div className="text-center mt-8">
            <p className="text-muted-foreground mb-4">
              Need help with your order? Our customer support team is here to assist you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline">
                Chat with Support
              </Button>
              <Button variant="outline">
                Call: 1800-123-4567
              </Button>
              <Button variant="outline">
                Email Support
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;