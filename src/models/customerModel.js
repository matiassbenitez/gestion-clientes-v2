import { DataTypes } from 'sequelize';
import sequelize from '../config/sequelize.js';
import { encrypt, decrypt } from '../config/crypto.js';

const Customer = sequelize.define('Customer', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  phone_number: {
    type: DataTypes.TEXT,
    allowNull: true,
    get() {
      return decrypt(this.getDataValue('phone_number'));
    },
    set(value) {
      this.setDataValue('phone_number', encrypt(value));
    }
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: true,
    get() {
      return decrypt(this.getDataValue('address'));
    },
    set(value) {
      this.setDataValue('address', encrypt(value));
    }
  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  state: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  zone_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  is_deleted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  tableName: 'customers',
  timestamps: false,
});

export default Customer;