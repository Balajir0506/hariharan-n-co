import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calculator, ChevronRight, ArrowLeft } from 'lucide-react';
import knowledge from '../data/knowledge.json';

import { SEO } from "../components/SEO";

export function CalculatorDetail() {
  const { id } = useParams<{ id: string }>();
  const calculatorData = knowledge.calculators.find(c => c.id === id) || knowledge.calculators[0];

  // Generic form states
  const [amount, setAmount] = useState<number | ''>('');
  const [rate, setRate] = useState<number | ''>('');
  const [tenure, setTenure] = useState<number | ''>('');
  const [type, setType] = useState('exclusive');
  
  // specific states
  const [revenue, setRevenue] = useState<number | ''>('');
  const [expenses, setExpenses] = useState<number | ''>('');
  const [assets, setAssets] = useState<number | ''>('');
  const [liabilities, setLiabilities] = useState<number | ''>('');
  
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    // Reset state on change
    setAmount(''); setRate(''); setTenure(''); setType('exclusive');
    setRevenue(''); setExpenses(''); setAssets(''); setLiabilities('');
    setResult(null);
  }, [id]);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const a = Number(amount) || 0;
    const r = Number(rate) || 0;
    const t = Number(tenure) || 0;
    
    switch (id) {
      case 'gst': {
        if (type === 'exclusive') {
          const gst = (a * r) / 100;
          setResult({ 'Net Amount': a, 'GST Amount': gst, 'Gross Amount': a + gst });
        } else {
          const net = a / (1 + r / 100);
          const gst = a - net;
          setResult({ 'Net Amount': net.toFixed(2), 'GST Amount': gst.toFixed(2), 'Gross Amount': a });
        }
        break;
      }
      case 'gst-mrp': {
        const net = a / (1 + r / 100);
        const gst = a - net;
        setResult({ 'Pre-GST Price': net.toFixed(2), 'GST Amount': gst.toFixed(2), 'MRP': a });
        break;
      }
      case 'gst-rate': {
        const gstRate = ((Number(revenue) - a) / a) * 100;
        setResult({ 'Base Amount': a, 'Final Amount': Number(revenue), 'Effective GST Rate (%)': gstRate.toFixed(2) });
        break;
      }
      case 'income-tax': {
        // Simple mock
        let tax = 0;
        if (a > 250000) tax += Math.min(a - 250000, 250000) * 0.05;
        if (a > 500000) tax += Math.min(a - 500000, 500000) * 0.2;
        if (a > 1000000) tax += (a - 1000000) * 0.3;
        setResult({ 'Total Income': a, 'Estimated Tax': tax.toFixed(2) });
        break;
      }
      case 'tds': {
        const tds = (a * r) / 100;
        setResult({ 'Payment Amount': a, 'TDS Rate (%)': r, 'TDS Amount': tds.toFixed(2), 'Net Payable': (a - tds).toFixed(2) });
        break;
      }
      case 'emi':
      case 'home-loan':
      case 'auto-loan': {
        const monthlyRate = r / (12 * 100);
        const months = t * 12;
        const emi = (a * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
        const totalAmount = emi * months;
        setResult({ 'Monthly EMI': emi.toFixed(2), 'Total Interest': (totalAmount - a).toFixed(2), 'Total Payment': totalAmount.toFixed(2) });
        break;
      }
      case 'hra': {
        const basic = a;
        const hraReceived = r;
        const rentPaid = t;
        const rentMinus10PercentBasic = rentPaid - (0.1 * basic);
        const fiftyPercentBasic = 0.5 * basic;
        const exempt = Math.max(0, Math.min(hraReceived, rentMinus10PercentBasic, fiftyPercentBasic));
        setResult({ 'Exempt HRA': exempt.toFixed(2), 'Taxable HRA': Math.max(0, hraReceived - exempt).toFixed(2) });
        break;
      }
      case 'net-profit': {
        const rev = Number(revenue) || 0;
        const exp = Number(expenses) || 0;
        const profit = rev - exp;
        const margin = rev > 0 ? (profit / rev) * 100 : 0;
        setResult({ 'Revenue': rev, 'Expenses': exp, 'Net Profit': profit, 'Net Profit Margin (%)': margin.toFixed(2) });
        break;
      }
      case 'net-worth': {
        const ast = Number(assets) || 0;
        const lib = Number(liabilities) || 0;
        const nw = ast - lib;
        setResult({ 'Total Assets': ast, 'Total Liabilities': lib, 'Net Worth': nw });
        break;
      }
      case 'effective-capital': {
        const cap = Number(assets) || 0;
        const res = Number(liabilities) || 0;
        const eff = cap + res;
        setResult({ 'Paid up Capital': cap, 'Reserves & Surplus': res, 'Effective Capital': eff });
        break;
      }
      case 'nsc':
      case 'compound-interest':
      case 'fd': {
        const amount = a * Math.pow((1 + r / 100), t);
        setResult({ 'Principal': a, 'Interest Earned': (amount - a).toFixed(2), 'Maturity Value': amount.toFixed(2) });
        break;
      }
      case 'simple-interest': {
        const interest = (a * r * t) / 100;
        setResult({ 'Principal': a, 'Interest Earned': interest.toFixed(2), 'Total Amount': (a + interest).toFixed(2) });
        break;
      }
      case 'sip': {
        const monthlyRate = r / 12 / 100;
        const months = t * 12;
        const maturity = a * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
        const invested = a * months;
        setResult({ 'Total Investment': invested.toFixed(2), 'Estimated Returns': (maturity - invested).toFixed(2), 'Total Value': maturity.toFixed(2) });
        break;
      }
      default:
        setResult({ 'Notice': 'Calculation logic pending' });
    }
  };

  const renderInputs = () => {
    switch (id) {
      case 'gst':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
              <input type="number" required value={amount} onChange={e => setAmount(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">GST Rate (%)</label>
              <select value={rate} onChange={e => setRate(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" required>
                <option value="">Select Rate</option>
                <option value="0">0%</option>
                <option value="5">5%</option>
                <option value="12">12%</option>
                <option value="18">18%</option>
                <option value="28">28%</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">GST Type</label>
              <div className="flex space-x-4">
                <label className="flex items-center"><input type="radio" checked={type === 'exclusive'} onChange={() => setType('exclusive')} className="mr-2 text-gold-500 focus:ring-gold-500" /> Exclusive</label>
                <label className="flex items-center"><input type="radio" checked={type === 'inclusive'} onChange={() => setType('inclusive')} className="mr-2 text-gold-500 focus:ring-gold-500" /> Inclusive</label>
              </div>
            </div>
          </>
        );
      case 'gst-mrp':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">MRP Amount</label>
              <input type="number" required value={amount} onChange={e => setAmount(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Applicable GST Rate (%)</label>
              <input type="number" required value={rate} onChange={e => setRate(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
          </>
        );
      case 'gst-rate':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Base Amount</label>
              <input type="number" required value={amount} onChange={e => setAmount(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Final Amount (Including GST)</label>
              <input type="number" required value={revenue} onChange={e => setRevenue(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
          </>
        );
      case 'income-tax':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Annual Income (₹)</label>
              <input type="number" required value={amount} onChange={e => setAmount(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Age Group</label>
              <select className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500">
                <option>Below 60 years</option>
                <option>60 to 80 years</option>
                <option>Above 80 years</option>
              </select>
            </div>
          </>
        );
      case 'tds':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Payment Amount</label>
              <input type="number" required value={amount} onChange={e => setAmount(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">TDS Rate (%)</label>
              <input type="number" required value={rate} onChange={e => setRate(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
          </>
        );
      case 'emi':
      case 'home-loan':
      case 'auto-loan':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Loan Amount</label>
              <input type="number" required value={amount} onChange={e => setAmount(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Interest Rate (% p.a.)</label>
              <input type="number" step="0.1" required value={rate} onChange={e => setRate(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Tenure (in years)</label>
              <input type="number" required value={tenure} onChange={e => setTenure(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
          </>
        );
      case 'hra':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Basic Salary (Yearly)</label>
              <input type="number" required value={amount} onChange={e => setAmount(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">HRA Received (Yearly)</label>
              <input type="number" required value={rate} onChange={e => setRate(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Rent Paid (Yearly)</label>
              <input type="number" required value={tenure} onChange={e => setTenure(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
          </>
        );
      case 'net-profit':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Revenue</label>
              <input type="number" required value={revenue} onChange={e => setRevenue(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Expenses</label>
              <input type="number" required value={expenses} onChange={e => setExpenses(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
          </>
        );
      case 'net-worth':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Assets</label>
              <input type="number" required value={assets} onChange={e => setAssets(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Liabilities</label>
              <input type="number" required value={liabilities} onChange={e => setLiabilities(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
          </>
        );
      case 'effective-capital':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Paid Up Share Capital</label>
              <input type="number" required value={assets} onChange={e => setAssets(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Reserves & Surplus</label>
              <input type="number" required value={liabilities} onChange={e => setLiabilities(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
          </>
        );
      case 'nsc':
      case 'fd':
      case 'simple-interest':
      case 'compound-interest':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Principal Amount</label>
              <input type="number" required value={amount} onChange={e => setAmount(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Interest Rate (% p.a.)</label>
              <input type="number" step="0.1" required value={rate} onChange={e => setRate(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Time Period (in years)</label>
              <input type="number" required value={tenure} onChange={e => setTenure(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
          </>
        );
      case 'sip':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Investment</label>
              <input type="number" required value={amount} onChange={e => setAmount(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Expected Return Rate (% p.a.)</label>
              <input type="number" step="0.1" required value={rate} onChange={e => setRate(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Time Period (in years)</label>
              <input type="number" required value={tenure} onChange={e => setTenure(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500" />
            </div>
          </>
        );
      default:
        return <p>Calculator coming soon.</p>;
    }
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      <SEO title={`${calculatorData.title} | Financial Tools | Hariharan N & Co`} description={calculatorData.description} url={`https://hnca.in/calculators/${calculatorData.id}`} />
      {/* Header */}
      <section className="bg-navy-900 text-white pt-32 pb-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Breadcrumbs */}
          <div className="flex items-center justify-center text-center text-sm text-slate-300 mb-6">
            <Link to="/knowledge-center" className="hover:text-gold-500 transition-colors">Knowledge Center</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-white">Calculators</span>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gold-500">{calculatorData?.title}</span>
          </div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#FFFFFF] text-[40px] md:text-[52px] lg:text-[64px] font-bold mb-6 font-serif"
            
          >
            {calculatorData?.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[22px] max-w-[850px] mx-auto text-center"
            style={{ color: 'rgba(255,255,255,0.85)' }}
          >
            {calculatorData?.description}
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-1 hidden lg:block">
            <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-6 sticky top-24">
              <h3 className="text-lg font-bold text-navy-900 mb-4 font-serif flex items-center">
                <Calculator className="w-5 h-5 mr-2 text-gold-500" />
                All Calculators
              </h3>
              <ul className="space-y-2 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                {knowledge.calculators.map(c => (
                  <li key={c.id}>
                    <Link 
                      to={`/calculators/${c.id}`}
                      className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                        c.id === id 
                          ? 'bg-gold-50 text-gold-700 font-semibold border-l-2 border-gold-500' 
                          : 'text-slate-600 hover:bg-slate-50 hover:text-navy-900'
                      }`}
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Calculator Interface */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-xl border border-slate-100 p-6 lg:p-8">
              
              {/* Mobile Back to List */}
              <div className="lg:hidden mb-6">
                 <Link to="/knowledge-center" className="inline-flex items-center text-sm font-medium text-gold-600 hover:text-gold-700">
                   <ArrowLeft className="w-4 h-4 mr-1" />
                   Back to Resource Center
                 </Link>
              </div>

              <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                {/* Form */}
                <div>
                  <h2 className="text-2xl font-bold text-navy-900 mb-6 font-serif">Enter Details</h2>
                  <form onSubmit={calculate}>
                    {renderInputs()}
                    <button type="submit" className="w-full bg-navy-900 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-gold-500 hover:text-navy-900 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 mt-4">
                      Calculate
                    </button>
                  </form>
                </div>

                {/* Result */}
                <div className="bg-slate-50 rounded-xl p-6 lg:p-8 border border-slate-200 h-full flex flex-col">
                  <h2 className="text-2xl font-bold text-navy-900 mb-6 font-serif">Result</h2>
                  
                  {result ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-4 flex-grow"
                    >
                      {Object.entries(result).map(([key, val]) => (
                        <div key={key} className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm flex justify-between items-center">
                          <span className="text-slate-600 text-sm md:text-base">{key}</span>
                          <span className="text-navy-900 font-bold text-lg md:text-xl">
                            {typeof val === 'number' || (typeof val === 'string' && !isNaN(Number(val))) 
                              ? `₹ ${Number(val).toLocaleString('en-IN')}`
                              : val as string}
                          </span>
                        </div>
                      ))}
                    </motion.div>
                  ) : (
                    <div className="flex-grow flex flex-col items-center justify-center text-slate-400">
                      <Calculator className="w-16 h-16 mb-4 opacity-50" />
                      <p className="text-center">Enter details and click calculate to see the results.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
