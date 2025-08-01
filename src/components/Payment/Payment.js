import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCoins, 
  faWallet, 
  faCreditCard, 
  faHistory,
  faArrowUp,
  faArrowDown,
  faCheck,
  faTimes,
  faClock
} from '@fortawesome/free-solid-svg-icons';
import { faBitcoin, faEthereum } from '@fortawesome/free-brands-svg-icons';
import './Payment.css';

const Payment = () => {
  const { balance, updateBalance } = useAuth();
  const [withdrawalAmount, setWithdrawalAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('bitcoin');
  const [showWithdrawalModal, setShowWithdrawalModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    {
      id: 'bitcoin',
      name: 'Bitcoin',
      icon: faBitcoin,
      color: '#f7931a',
      minAmount: 0.001,
      fee: 0.0001
    },
    {
      id: 'ethereum',
      name: 'Ethereum',
      icon: faEthereum,
      color: '#627eea',
      minAmount: 0.01,
      fee: 0.001
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: faCreditCard,
      color: '#0070ba',
      minAmount: 10,
      fee: 2.5
    }
  ];

  const transactions = [
    {
      id: 1,
      type: 'withdrawal',
      amount: 0.001,
      currency: 'BTC',
      method: 'Bitcoin',
      status: 'completed',
      date: '2024-01-15T10:30:00Z',
      txHash: '0x1234...5678'
    },
    {
      id: 2,
      type: 'deposit',
      amount: 0.0005,
      currency: 'BTC',
      method: 'Mining',
      status: 'completed',
      date: '2024-01-14T15:45:00Z',
      txHash: null
    },
    {
      id: 3,
      type: 'withdrawal',
      amount: 0.002,
      currency: 'BTC',
      method: 'Bitcoin',
      status: 'pending',
      date: '2024-01-13T09:20:00Z',
      txHash: '0xabcd...efgh'
    }
  ];

  const selectedPaymentMethod = paymentMethods.find(method => method.id === selectedMethod);

  const handleWithdrawal = () => {
    const amount = parseFloat(withdrawalAmount);
    if (!amount || amount <= 0) return;
    
    if (amount > balance) {
      alert('Insufficient balance');
      return;
    }

    if (amount < selectedPaymentMethod.minAmount) {
      alert(`Minimum withdrawal amount is ${selectedPaymentMethod.minAmount} ${selectedPaymentMethod.id === 'paypal' ? 'USD' : selectedPaymentMethod.name}`);
      return;
    }

    setShowWithdrawalModal(true);
  };

  const confirmWithdrawal = async () => {
    setIsProcessing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const amount = parseFloat(withdrawalAmount);
    updateBalance(-amount);
    setWithdrawalAmount('');
    setShowWithdrawalModal(false);
    setIsProcessing(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'var(--success)';
      case 'pending': return 'var(--warning)';
      case 'failed': return 'var(--danger)';
      default: return 'var(--text-secondary)';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return faCheck;
      case 'pending': return faClock;
      case 'failed': return faTimes;
      default: return faClock;
    }
  };

  return (
    <div className="payment">
      <div className="container">
        {/* Header */}
        <div className="payment-header">
          <h1 className="gradient-text">Payment & Withdrawal</h1>
          <p>Manage your earnings and withdrawal methods</p>
        </div>

        <div className="payment-content">
          {/* Balance Card */}
          <div className="balance-card card">
            <div className="balance-info">
              <div className="balance-icon">
                <FontAwesomeIcon icon={faCoins} />
              </div>
              <div className="balance-details">
                <h2>Available Balance</h2>
                <div className="balance-amount">{balance.toFixed(6)} BTC</div>
                <p>≈ ${(balance * 45000).toFixed(2)} USD</p>
              </div>
            </div>
          </div>

          {/* Withdrawal Section */}
          <div className="withdrawal-section">
            <div className="withdrawal-card card">
              <h3>Withdraw Funds</h3>
              <p>Choose your preferred withdrawal method</p>

              {/* Payment Methods */}
              <div className="payment-methods">
                <h4>Select Payment Method</h4>
                <div className="methods-grid">
                  {paymentMethods.map((method) => (
                    <div
                      key={method.id}
                      className={`method-card ${selectedMethod === method.id ? 'selected' : ''}`}
                      onClick={() => setSelectedMethod(method.id)}
                    >
                      <div className="method-icon" style={{ backgroundColor: method.color }}>
                        <FontAwesomeIcon icon={method.icon} />
                      </div>
                      <div className="method-info">
                        <h5>{method.name}</h5>
                        <p>Min: {method.minAmount} {method.id === 'paypal' ? 'USD' : method.name}</p>
                        <p>Fee: {method.fee} {method.id === 'paypal' ? 'USD' : method.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Withdrawal Form */}
              <div className="withdrawal-form">
                <div className="form-group">
                  <label className="form-label">Withdrawal Amount</label>
                  <div className="amount-input-container">
                    <input
                      type="number"
                      value={withdrawalAmount}
                      onChange={(e) => setWithdrawalAmount(e.target.value)}
                      className="form-input"
                      placeholder={`Min: ${selectedPaymentMethod.minAmount} ${selectedPaymentMethod.id === 'paypal' ? 'USD' : selectedPaymentMethod.name}`}
                      step="0.000001"
                    />
                    <span className="currency-label">
                      {selectedPaymentMethod.id === 'paypal' ? 'USD' : selectedPaymentMethod.name}
                    </span>
                  </div>
                  <div className="fee-info">
                    Fee: {selectedPaymentMethod.fee} {selectedPaymentMethod.id === 'paypal' ? 'USD' : selectedPaymentMethod.name}
                  </div>
                </div>

                <button
                  className="btn btn-primary btn-lg w-100"
                  onClick={handleWithdrawal}
                  disabled={!withdrawalAmount || parseFloat(withdrawalAmount) <= 0}
                >
                  <FontAwesomeIcon icon={faArrowUp} />
                  Withdraw Funds
                </button>
              </div>
            </div>
          </div>

          {/* Transaction History */}
          <div className="history-section">
            <div className="history-card card">
              <div className="history-header">
                <h3>
                  <FontAwesomeIcon icon={faHistory} />
                  Transaction History
                </h3>
              </div>
              <div className="transactions-list">
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="transaction-item">
                    <div className="transaction-icon">
                      <FontAwesomeIcon 
                        icon={transaction.type === 'withdrawal' ? faArrowUp : faArrowDown}
                        style={{ color: transaction.type === 'withdrawal' ? 'var(--danger)' : 'var(--success)' }}
                      />
                    </div>
                    <div className="transaction-details">
                      <div className="transaction-info">
                        <h4>{transaction.type === 'withdrawal' ? 'Withdrawal' : 'Deposit'}</h4>
                        <p>{transaction.method}</p>
                        <span className="transaction-date">{formatDate(transaction.date)}</span>
                      </div>
                      <div className="transaction-amount">
                        <div className="amount">
                          {transaction.type === 'withdrawal' ? '-' : '+'}
                          {transaction.amount} {transaction.currency}
                        </div>
                        <div className="status" style={{ color: getStatusColor(transaction.status) }}>
                          <FontAwesomeIcon icon={getStatusIcon(transaction.status)} />
                          {transaction.status}
                        </div>
                      </div>
                    </div>
                    {transaction.txHash && (
                      <div className="transaction-hash">
                        <span>TX: {transaction.txHash}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Withdrawal Modal */}
      {showWithdrawalModal && (
        <div className="withdrawal-modal">
          <div className="modal-content glass">
            <div className="modal-header">
              <h3>Confirm Withdrawal</h3>
              <button 
                className="close-btn"
                onClick={() => setShowWithdrawalModal(false)}
                disabled={isProcessing}
              >
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>
            <div className="modal-body">
              <div className="withdrawal-summary">
                <div className="summary-item">
                  <span>Amount:</span>
                  <span>{withdrawalAmount} {selectedPaymentMethod.name}</span>
                </div>
                <div className="summary-item">
                  <span>Fee:</span>
                  <span>{selectedPaymentMethod.fee} {selectedPaymentMethod.name}</span>
                </div>
                <div className="summary-item total">
                  <span>You'll receive:</span>
                  <span>{(parseFloat(withdrawalAmount) - selectedPaymentMethod.fee).toFixed(6)} {selectedPaymentMethod.name}</span>
                </div>
              </div>
              <div className="modal-actions">
                <button
                  className="btn btn-primary btn-lg"
                  onClick={confirmWithdrawal}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <div className="spinner"></div>
                      Processing...
                    </>
                  ) : (
                    'Confirm Withdrawal'
                  )}
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowWithdrawalModal(false)}
                  disabled={isProcessing}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment; 