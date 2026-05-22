import { DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';
import { encrypt, decrypt } from '../config/crypto.js';

const Transaction = sequelize.define('Transaction', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  customer_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  type: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  method: {
    type: DataTypes.STRING(50),
    defaultValue: null,
  },
  description: {
    type: DataTypes.TEXT,
    defaultValue: null,
    get() {
      return decrypt(this.getDataValue('description'));
    },
    set(value) {
      this.setDataValue('description', encrypt(value));
    }
  },
  amount: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false,
  },
  transaction_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  is_deleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  is_reconciled: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  tableName: 'transactions',
  timestamps: false,
});

export default Transaction;