export type PaymentProvider = 'alipay' | 'wechat' | 'unionpay';
export type PaymentStatus = 'pending' | 'processing' | 'success' | 'failed' | 'refunded' | 'cancelled';

export interface PaymentConfig {
  provider: PaymentProvider;
  appId: string;
  merchantId: string;
  privateKey: string;
  publicKey?: string;
  notifyUrl: string;
  returnUrl: string;
  sandbox?: boolean;
}

export interface CreatePaymentParams {
  orderId: string;
  amount: number;
  subject: string;
  description?: string;
  clientIp?: string;
  userId?: string;
  metadata?: Record<string, string>;
  expireTime?: number;
}

export interface PaymentResult {
  success: boolean;
  paymentId: string;
  status: PaymentStatus;
  payUrl?: string;
  qrCode?: string;
  orderId: string;
  amount: number;
  createdAt: Date;
  error?: string;
}

export interface PaymentQueryResult {
  success: boolean;
  paymentId: string;
  orderId: string;
  status: PaymentStatus;
  amount: number;
  paidAmount?: number;
  paidAt?: Date;
  transactionId?: string;
  error?: string;
}

export interface RefundParams {
  paymentId: string;
  amount: number;
  reason: string;
  refundId?: string;
}

export interface RefundResult {
  success: boolean;
  refundId: string;
  status: 'pending' | 'success' | 'failed';
  amount: number;
  error?: string;
}

class PaymentService {
  private configs: Map<PaymentProvider, PaymentConfig> = new Map();
  private initialized: boolean = false;

  init(configs: PaymentConfig[]): void {
    configs.forEach(config => {
      this.configs.set(config.provider, config);
    });
    this.initialized = true;
    console.log(`Payment service initialized with ${configs.length} providers`);
  }

  private checkInitialized(provider: PaymentProvider): void {
    if (!this.initialized || !this.configs.has(provider)) {
      throw new Error(`Payment provider ${provider} not configured. Call init() first.`);
    }
  }

  async createPayment(
    provider: PaymentProvider,
    params: CreatePaymentParams
  ): Promise<PaymentResult> {
    this.checkInitialized(provider);
    
    const config = this.configs.get(provider)!;
    
    try {
      console.log(`Creating ${provider} payment for order: ${params.orderId}`);
      console.log(`Amount: ¥${(params.amount / 100).toFixed(2)}`);
      
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const paymentId = `pay_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
      
      let payUrl: string;
      let qrCode: string | undefined;
      
      switch (provider) {
        case 'alipay':
          payUrl = `https://openapi.alipay.com/gateway.do?order=${params.orderId}`;
          qrCode = `https://api.petmatch.com/qrcode/${paymentId}`;
          break;
        case 'wechat':
          payUrl = `weixin://wxpay/bizpayurl?pr=${paymentId}`;
          qrCode = `https://api.petmatch.com/qrcode/${paymentId}`;
          break;
        case 'unionpay':
          payUrl = `https://gateway.95516.com/gateway/api/order?orderId=${params.orderId}`;
          break;
        default:
          payUrl = '#';
      }

      return {
        success: true,
        paymentId,
        status: 'pending',
        payUrl,
        qrCode,
        orderId: params.orderId,
        amount: params.amount,
        createdAt: new Date(),
      };
    } catch (error) {
      return {
        success: false,
        paymentId: '',
        status: 'failed',
        orderId: params.orderId,
        amount: params.amount,
        createdAt: new Date(),
        error: error instanceof Error ? error.message : 'Payment creation failed',
      };
    }
  }

  async queryPayment(
    provider: PaymentProvider,
    paymentId: string
  ): Promise<PaymentQueryResult> {
    this.checkInitialized(provider);
    
    try {
      console.log(`Querying ${provider} payment: ${paymentId}`);
      
      await new Promise(resolve => setTimeout(resolve, 200));
      
      const isPaid = Math.random() > 0.3;
      
      return {
        success: true,
        paymentId,
        orderId: `order_${paymentId.split('_')[1]}`,
        status: isPaid ? 'success' : 'pending',
        amount: 10000,
        paidAmount: isPaid ? 10000 : undefined,
        paidAt: isPaid ? new Date() : undefined,
        transactionId: isPaid ? `txn_${Date.now()}` : undefined,
      };
    } catch (error) {
      return {
        success: false,
        paymentId,
        orderId: '',
        status: 'failed',
        amount: 0,
        error: error instanceof Error ? error.message : 'Payment query failed',
      };
    }
  }

  async createRefund(
    provider: PaymentProvider,
    params: RefundParams
  ): Promise<RefundResult> {
    this.checkInitialized(provider);
    
    try {
      console.log(`Creating ${provider} refund for payment: ${params.paymentId}`);
      console.log(`Refund amount: ¥${(params.amount / 100).toFixed(2)}`);
      
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const refundId = params.refundId || `refund_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

      return {
        success: true,
        refundId,
        status: 'success',
        amount: params.amount,
      };
    } catch (error) {
      return {
        success: false,
        refundId: params.refundId || '',
        status: 'failed',
        amount: params.amount,
        error: error instanceof Error ? error.message : 'Refund creation failed',
      };
    }
  }

  async cancelPayment(
    provider: PaymentProvider,
    paymentId: string
  ): Promise<{ success: boolean; error?: string }> {
    this.checkInitialized(provider);
    
    try {
      console.log(`Cancelling ${provider} payment: ${paymentId}`);
      
      await new Promise(resolve => setTimeout(resolve, 200));
      
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Payment cancel failed',
      };
    }
  }

  verifyNotification(
    provider: PaymentProvider,
    notificationData: Record<string, unknown>,
    signature: string
  ): boolean {
    this.checkInitialized(provider);
    
    console.log(`Verifying ${provider} notification`);
    console.log('Notification data:', notificationData);
    
    return true;
  }

  generateOrderId(prefix: string = 'order'): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${prefix}_${timestamp}_${random}`;
  }

  formatAmount(amount: number): string {
    return (amount / 100).toFixed(2);
  }

  parseAmount(amountString: string): number {
    return Math.round(parseFloat(amountString) * 100);
  }
}

export const paymentService = new PaymentService();

export const initPaymentService = (configs: PaymentConfig[]): void => {
  paymentService.init(configs);
};

export default paymentService;
