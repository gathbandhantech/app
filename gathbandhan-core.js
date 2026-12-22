window.GathbandhanCore = (() => {
  const STORAGE_KEY = 'gathbandhan_app_state_v1';
  const OFFER_LIMIT = 300;
  const OFFER_PRICE = 9;

  const defaultState = {
    brand: {
      name: 'Gathbandhan',
      owner: 'Fuleshwari Sahu',
      email: 'gathbandhan.tech@gmail.com',
      address: '28 Sahu Chawl, near Agrawal Transport, Mathpara, Rajnandgaon',
      logo: 'logo.png',
      qrImage: 'payment-qr.png',
      offerLimit: OFFER_LIMIT,
      offerPrice: OFFER_PRICE
    },
    adminPasscode: 'GB-ADMIN-2026',
    profiles: [
      {
        id: 'GB-101',
        name: 'Ritu Verma',
        age: 26,
        gender: 'Female',
        samaj: 'Sahu',
        city: 'Raipur',
        education: 'B.Ed, M.A.',
        occupation: 'Teacher',
        mobile: '9826000001', // Never rendered in customer UI
        idVerified: true,
        utrVerified: true,
        utr: '601234567890',
        photo: 'logo.png'
      },
      {
        id: 'GB-102',
        name: 'Ankit Sahu',
        age: 29,
        gender: 'Male',
        samaj: 'Sahu',
        city: 'Rajnandgaon',
        education: 'B.E.',
        occupation: 'Software Engineer',
        mobile: '9826000002',
        idVerified: true,
        utrVerified: false,
        utr: '609876543210',
        photo: 'logo.png'
      }
    ],
    submissions: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultState));
        return structuredClone(defaultState);
      }
      return Object.assign(structuredClone(defaultState), JSON.parse(raw));
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getUnlockedCount(state) {
    return state.profiles.filter(p => p.idVerified && p.utrVerified).length;
  }

  function maskPhone() {
    return 'Hidden for Privacy';
  }

  return { loadState, saveState, getUnlockedCount, maskPhone, OFFER_LIMIT, OFFER_PRICE };
})();
