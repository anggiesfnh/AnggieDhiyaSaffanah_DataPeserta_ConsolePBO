// LATIHAN
// nama, umur, jurusan, nilai, grade

class Peserta {
    // property
    constructor(nama, umur, nilai1) {
        this.nama = nama;
        this.umur = umur;
        this._nilai = nilai1;
    }

    // method
    penilaian() {
        if (this._nilai >= 0 && this._nilai < 60 && typeof this._nilai === 'number') {
            console.log("Grade      : Anda tidak lulus");
        } else if (this._nilai >= 60 && this._nilai < 70 && typeof this._nilai === 'number') {
            console.log("Grade      : D");
        } else if (this._nilai >= 70 && this._nilai < 80 && typeof this._nilai === 'number') {
            console.log("Grade      : C");
        } else if (this._nilai >= 80 && this._nilai < 90 && typeof this._nilai === 'number') {
            console.log("Grade      : B");
        } else if (this._nilai >= 90 && this._nilai <= 100 && typeof this._nilai === 'number') {
            console.log("Grade      : A");
        }
        // else {
        //     console.log("Grade  : nilai tidak valid");
        //     // grade = 'nilai tidak valid';
        // }
    }

    get nilai() {
        return this._nilai;
    }

    set nilai(x) {
        if (typeof x !== 'number') {
            console.log('Nilai harus berupa angka.');
        } else if (x < 0 || x > 100) {
            console.log('Angka harus diantara 0 sampai 100.');
        }
    }
}

class ProgWeb extends Peserta {
    constructor(nama, umur, jurusan, nilai1) {
        super(nama, umur, nilai1);
        this.jurusan = jurusan;
    }

    tampilWeb() {
        console.log(`Nama       : ${JurusanWeb.nama} \nUmur       : ${JurusanWeb.umur} tahun \nJurusan    : ${JurusanWeb.jurusan} \nNilai      : ${JurusanWeb.nilai}`);
        JurusanWeb.penilaian(); // untuk memanggil method grade
        JurusanWeb.nilai = JurusanWeb.nilai; // untuk get dan set nya, menampilkan jika input error
    }
}

class ProgDesign extends Peserta {
    constructor(nama, umur, jurusan, nilai1) {
        super(nama, umur, nilai1);
        this.jurusan = jurusan;
    }

    tampilDesign() {
        console.log(`Nama       : ${JurusanDesign.nama} \nUmur       : ${JurusanDesign.umur} tahun \nJurusan    : ${JurusanDesign.jurusan} \nNilai      : ${JurusanDesign.nilai}`);
        JurusanDesign.penilaian(); // untuk memanggil method grade
        JurusanDesign.nilai = JurusanDesign.nilai; // untuk get dan set nya, menampilkan jika input error
    }
}

//  instantiate

let JurusanWeb = new ProgWeb('Anggie', 18, 'Node.js', 89);
JurusanWeb.tampilWeb();
console.log();

let JurusanDesign = new ProgDesign('Nanda', 18, 'Software Design', '91');
JurusanDesign.tampilDesign();
console.log();