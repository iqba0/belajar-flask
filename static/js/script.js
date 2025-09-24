function tampilkanNama() {
     var nama = document.getElementById('namaInput').value;
        if(nama.trim() !== "") {
            document.getElementById('hasil').innerText = `Halo, ${nama} !`;
        } else {
                document.getElementById('hasil').innerText = "Silakan masukkan nama.";
        }
    }