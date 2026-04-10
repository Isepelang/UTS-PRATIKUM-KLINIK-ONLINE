const form = document.getElementById('formPemesanan');
const modal = document.getElementById('customModal');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const closeModal = document.getElementById('closeModal');

function showModal(title, message) {
  modalTitle.innerText = title;
  modalMessage.innerText = message;
  modal.classList.add('show');
}

closeModal.addEventListener('click', () => {
  modal.classList.remove('show');
});

form.addEventListener('submit', function (e) {
  e.preventDefault();
  let isValid = true;

  document.querySelectorAll('.error').forEach((el) => (el.innerHTML = ''));

  const nama = document.getElementById('nama').value.trim();
  if (!nama) {
    document.getElementById('err-nama').innerText = 'Nama tidak boleh kosong!';
    isValid = false;
  }

  const email = document.getElementById('email').value.trim();
  const emailPola = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPola.test(email)) {
    document.getElementById('err-email').innerText = 'Format email tidak valid!';
    isValid = false;
  }

  const jumlah = document.getElementById('jumlah').value;
  if (!jumlah || jumlah <= 0) {
    document.getElementById('err-jumlah').innerText = 'Jumlah harus angka positif!';
    isValid = false;
  }

  const jenis = document.getElementById('jenis_obat').value;
  if (!jenis) {
    document.getElementById('err-jenis').innerText = 'Pilih jenis obat terlebih dahulu!';
    isValid = false;
  }

  const bayar = document.querySelector('input[name="bayar"]:checked');
  if (!bayar) {
    document.getElementById('err-bayar').innerText = 'Pilih metode pembayaran!';
    isValid = false;
  }

  if (isValid) {
    showModal(
      'Pesanan Berhasil',
      `Terima kasih, ${nama}. Pesanan ${jenis} sejumlah ${jumlah} pack sedang diproses.`
    );
    form.reset();
  }
});

let dataItem = [
  { id: 1, nama: 'Paracetamol Premium', jumlah: 2 },
  { id: 2, nama: 'Vitamin C Booster', jumlah: 1 },
  { id: 3, nama: 'Obat Batuk Syrup', jumlah: 3 },
  { id: 4, nama: 'Tolak Angin', jumlah: 5 },
];

const listDinamis = document.getElementById('listDinamis');
const btnTambah = document.getElementById('btnTambah');
const itemBaru = document.getElementById('itemBaru');
const jumlahBaru = document.getElementById('jumlahBaru');

function renderList() {
  listDinamis.innerHTML = '';

  dataItem.forEach((item, index) => {
    const li = document.createElement('li');

    li.innerHTML = `
      <div class="item-info">
        <strong>${item.nama}</strong>
        <span class="badge-jumlah">${item.jumlah} Pcs</span>
      </div>
    `;

    const btnHapus = document.createElement('button');
    btnHapus.innerText = 'Hapus';

    btnHapus.onclick = function () {
      dataItem.splice(index, 1);
      renderList();
    };

    li.appendChild(btnHapus);
    listDinamis.appendChild(li);
  });
}

btnTambah.addEventListener('click', function () {
  const inputNama = itemBaru.value.trim();
  const inputJumlah = parseInt(jumlahBaru.value);

  if (inputNama && inputJumlah > 0) {
    dataItem.push({ id: Date.now(), nama: inputNama, jumlah: inputJumlah });

    itemBaru.value = '';
    jumlahBaru.value = '';

    renderList();
  } else {
    showModal('Peringatan', 'Isi nama obat dan jumlahnya (minimal 1) dengan benar!');
  }
});

renderList();
