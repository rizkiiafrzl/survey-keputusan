window.onload = () => {
  let masterData = {};

  const kepuasan = document.querySelectorAll(".kepuasan");
  kepuasan.forEach((element) => {
    element.addEventListener("click", function () {
      const kategori = this.dataset.key;
      const value = this.dataset.value;

      deleteActiveClass(kategori);
      this.classList.add("active");
      document.querySelector("#textKepuasan" + this.dataset.id).innerHTML =
        this.dataset.text;

      masterData[kategori] = value;

      // LOGIKA BARU: Jika pelayanan puas, semua kategori lain 1 dan saran disable
      if (kategori === 'pelayanan') {
        if (value == "1") { // PUAS
          ['fasilitas', 'kebersihan', 'hidangan'].forEach(function(kat) {
            masterData[kat] = "1";
          });
          document.querySelectorAll('.saran').forEach(function(saran) {
            saran.classList.add('disabled-saran');
            saran.classList.remove('active');
            saran.style.pointerEvents = 'none';
          });
          // Tampilkan pesan terima kasih
          var pesan = document.getElementById("pesan-terimakasih");
          if (pesan) {
            pesan.style.display = "block";
            pesan.innerText = "Terima kasih atas penilaian Anda!";
          }
        } else if (value == "0") { // TIDAK PUAS
          document.querySelectorAll('.saran').forEach(function(saran) {
            saran.classList.remove('disabled-saran');
            saran.style.pointerEvents = 'auto';
          });
          // Reset semua kategori lain ke 1 (puas) dulu
          ['fasilitas', 'kebersihan', 'hidangan'].forEach(function(kat) {
            masterData[kat] = "1";
          });
          // Sembunyikan pesan terima kasih
          var pesan = document.getElementById("pesan-terimakasih");
          if (pesan) {
            pesan.style.display = "none";
          }
        }
      }
    });
  });

  function deleteActiveClass(kategori) {
    document
      .querySelectorAll(".kepuasan[data-key='" + kategori + "']")
      .forEach((element) => {
        element.classList.remove("active");
      });
  }

  function deleteTextKepuasan() {
    document.querySelectorAll(".text-kepuasan").forEach((element) => {
      element.innerHTML = "";
    });
  }

  // const saran = document.querySelectorAll(".saran");
  // saran.forEach((elm) => {
  //   elm.addEventListener("click", function () {
  //     saran.forEach((elmSaran) => elmSaran.classList.remove("active"));
  //     this.classList.add("active");

  //     // $(".mid-section").slideUp();
  //     deleteActiveClass();
  //     // deleteTextKepuasan();

  //     if (
  //       Object.keys(masterData).length > 0 &&
  //       masterData[this.dataset.value]
  //     ) {
  //       const selectedSatisfy = document.querySelector(
  //         '.kepuasan[data-value="' + masterData[this.dataset.value] + '"]'
  //       );

  //       selectedSatisfy.classList.add("active");
  //       document.querySelector(
  //         "#textKepuasan" + selectedSatisfy.dataset.id
  //       ).innerHTML = selectedSatisfy.dataset.text;
  //     }

  //     // $(".mid-section").slideDown();
  //   });
  // });

  // Interaksi disable/enable saran berdasarkan kepuasan
  const kepuasanEls = document.querySelectorAll('.kepuasan');
  kepuasanEls.forEach(function(el) {
    el.addEventListener('click', function() {
      var value = this.dataset.value;
      if (value == "1") { // PUAS
        document.querySelectorAll('.saran').forEach(function(saran) {
          saran.classList.add('disabled-saran');
          saran.classList.remove('active');
          saran.style.pointerEvents = 'none';
        });
      } else if (value == "0") { // TIDAK PUAS
        document.querySelectorAll('.saran').forEach(function(saran) {
          saran.classList.remove('disabled-saran');
          saran.style.pointerEvents = 'auto';
        });
      }
    });
  });

  // Handler klik pada saran
  document.querySelectorAll('.saran').forEach(function(el) {
    el.addEventListener('click', function() {
      if (!this.classList.contains('disabled-saran')) {
        this.classList.toggle('active');
        var kat = this.dataset.value;
        // Jika aktif, set 0 (tidak puas), jika tidak aktif, set 1 (puas)
        masterData[kat] = this.classList.contains('active') ? "0" : "1";
      }
    });
  });

  // Pilihan lokasi berbasis logo
  document.querySelectorAll('.lokasi-item').forEach(function(el) {
    el.addEventListener('click', function() {
      // Hilangkan aktif di semua
      document.querySelectorAll('.lokasi-item').forEach(function(item) {
        item.classList.remove('active');
      });
      // Aktifkan yang dipilih
      this.classList.add('active');
      // Set value ke input hidden
      document.getElementById('lokasi').value = this.dataset.value;
      // Sembunyikan error lokasi jika ada
      tampilkanErrorLokasi(false);
    });
  });

  // Fungsi untuk menampilkan/sembunyikan pesan error lokasi
  function tampilkanErrorLokasi(show) {
    var errorDiv = document.getElementById("error-lokasi");
    if (errorDiv) {
      if (show) {
        errorDiv.style.display = "block";
        errorDiv.innerText = "Silakan pilih lokasi mess!";
      } else {
        errorDiv.style.display = "none";
        errorDiv.innerText = "";
      }
    }
  }

  // Validasi lokasi sebelum submit
  $("#formID").submit(function (event) {
    event.preventDefault();

    // Validasi lokasi
    if (!document.getElementById('lokasi').value) {
      tampilkanErrorLokasi(true);
      return;
    } else {
      tampilkanErrorLokasi(false);
    }

    if (Object.keys(masterData).length < 4) {
      tampilkanErrorPenilaian(true);
      return;
    } else {
      tampilkanErrorPenilaian(false);
    }

    // Validasi: Jika Tidak Puas, wajib pilih minimal satu bagian saran
    var kepuasan = document.querySelector('.kepuasan.active');
    if (kepuasan && kepuasan.dataset.value == "0") { // Tidak Puas
      if (document.querySelectorAll('.saran.active').length < 1) {
        tampilkanErrorSaran(true);
        return;
      } else {
        tampilkanErrorSaran(false);
      }
    } else {
      tampilkanErrorSaran(false);
    }

    // Ambil value lokasi dan saran, masukkan ke masterData
    masterData["lokasi"] = document.getElementById("lokasi").value;
    masterData["saran"] = document.getElementById("saran").value;

    document.querySelector('input[name="submited_data"]').value =
      JSON.stringify(masterData);

    $(this)[0].submit();
  });

  // Fungsi untuk menampilkan/sembunyikan pesan error saran
  function tampilkanErrorSaran(show) {
    var errorDiv = document.getElementById("error-saran");
    if (errorDiv) {
      if (show) {
        errorDiv.style.display = "block";
        errorDiv.innerText = "Silakan pilih minimal satu bagian yang tidak puas!";
      } else {
        errorDiv.style.display = "none";
        errorDiv.innerText = "";
      }
    }
  }

  // Fungsi untuk menampilkan/sembunyikan pesan error penilaian
  function tampilkanErrorPenilaian(show) {
    var errorDiv = document.getElementById("error-penilaian");
    if (errorDiv) {
      if (show) {
        errorDiv.style.display = "block";
        errorDiv.innerText = "Mohon berikan penilaian semua kategori!";
      } else {
        errorDiv.style.display = "none";
        errorDiv.innerText = "";
      }
    }
  }

  // Setiap kali user klik saran, cek ulang validasi dan sembunyikan error jika sudah benar
  document.querySelectorAll('.saran').forEach(function(el) {
    el.addEventListener('click', function() {
      var kepuasan = document.querySelector('.kepuasan.active');
      if (kepuasan && kepuasan.dataset.value == "0") {
        if (document.querySelectorAll('.saran.active').length >= 1) {
          tampilkanErrorSaran(false);
        }
      }
    });
  });

  // Perbaiki error addEventListener pada #loadbtn
  const loadBtn = document.querySelector("#loadbtn");
  if (loadBtn) {
    loadBtn.addEventListener("click", function () {
      const startDate = document.querySelector("#startDate").value;
      const endDate = document.querySelector("#endDate").value;
      if (!startDate || !endDate) {
        alert("Lengkapi tanggal awal dan tanggal akhir!");
        return;
      }

      const diffStart = moment(startDate, "DD-MM-YYYY");
      const diffEnd = moment(endDate, "DD-MM-YYYY");

      if (diffStart > diffEnd) {
        alert("Tanggal awal tidak boleh lebih dari tanggal akhir!");
        return;
      }

      document.querySelector(".table-section").innerHTML = "";

      getDataByRangeDate(startDate, endDate);
    });
  }

  function getDataByDate(date) {
    const baseUrl = document.querySelector("meta[name='baseURL']").content;

    $.ajax({
      url: baseUrl + "/tamu/report?date=" + date,
      type: "get",
      success: function (results) {
        const data = JSON.parse(results);
        const dataSurvey = data.data;
        renderResults(dataSurvey);
      },
    });
  }

  function getDataByRangeDate(startDate, endDate) {
    const baseUrl = document.querySelector("meta[name='baseURL']").content;

    $.ajax({
      url:
        baseUrl + "/tamu/report?startDate=" + startDate + "&endDate=" + endDate,
      type: "get",
      success: function (results) {
        const data = JSON.parse(results);
        const dataSurvey = data.data;
        renderAllChart(dataSurvey);
        // console.log(dataSurvey);
      },
    });
  }

  // $("#datepicker").daterangepicker({
  //   startDate: moment().subtract(1, "months"),
  //   endDate: moment(),
  //   maxDate: moment(),
  //   opens: "center",
  //   autoUpdateInput: false,
  // });

  // $("#datepicker").on("apply.daterangepicker", function (ev, picker) {
  //   $("#startDate").val(picker.startDate.format("MM/DD/YYYY"));
  //   $("#endDate").val(picker.endDate.format("MM/DD/YYYY"));
  //   $("#datepicker").val(
  //     picker.startDate.format("DD-MM-YYYY") +
  //       " - " +
  //       picker.endDate.format("DD-MM-YYYY")
  //   );
  // });

  $("#startDate").daterangepicker({
    singleDatePicker: true,
    autoApply: true,
    showDropdowns: true,
    locale: {
      format: "DD-MM-YYYY",
    },
    startDate: moment().startOf("month"),
  });
  $("#endDate").daterangepicker({
    singleDatePicker: true,
    autoApply: true,
    showDropdowns: true,
    locale: {
      format: "DD-MM-YYYY",
    },
  });

  function renderResults(data) {
    const master = {
      0: "TIDAK PUAS",
      1: "PUAS",
    };

    let parentElm = "";
    data.forEach((item) => {
      let elm = "<tr>";
      elm += "<th scope='row'>" + item.TANGGAL + "</th>";
      elm += "<td>" + master[item.PELAYANAN] + "</td>";
      elm += "<td>" + master[item.HIDANGAN] + "</td>";
      elm += "<td>" + master[item.FASILITAS] + "</td>";
      elm += "<td>" + master[item.KEBERSIHAN] + "</td>";
      elm += "</tr>";

      parentElm += elm;
    });

    document.querySelector(".body-table").innerHTML = parentElm;
  }

  function renderAllChart(data) {
    const listKeys = Object.keys(data);
    listKeys.forEach((item) => {
      renderChart(data[item]);
    });

    const tablesection = document.querySelector(".table-section");

    const legendElm = document.createElement("div");
    legendElm.classList.add("col-xs-12", "col-md-8", "col-md-offset-2");
    legendElm.style.cssText = "margin-top:30px;";
    const legendHtml = createChartLegend();

    legendElm.innerHTML = legendHtml;
    tablesection.appendChild(legendElm);
  }

  function renderChart(dataValues) {
    const parentElmChart = document.querySelector(".table-section");
    const newChartElm = document.createElement("div");
    newChartElm.classList.add(
      "col-xs-12",
      "col-md-6",
      "text-center",
      "container-chart"
    );

    newChartElm.style.cssText = "margin-top: 20px;";

    let expHtml = "<h5>" + dataValues.name + "</h5>";
    expHtml +=
      '<div class="container-chart" style="width: 300px;height: 300px">';
    expHtml +=
      '<canvas class="chart-' + dataValues.name.toLowerCase() + '"></canvas>';
    expHtml += "</div>";

    newChartElm.innerHTML = expHtml;

    parentElmChart.appendChild(newChartElm);

    const data = {
      // labels: ["Sangat Puas", "Cukup Puas", "Tidak Puas"],
      datasets: [
        {
          label: "Orang",
          data: [dataValues.PUAS, dataValues.TIDAKPUAS],
          backgroundColor: [
            "rgb(51, 204, 51)",
            "rgb(255, 99, 132)",
          ],
          hoverOffset: 4,
        },
      ],
    };

    const config = {
      type: "pie",
      data: data,
      plugins: [ChartDataLabels],
      options: {
        plugins: {
          datalabels: {
            color: "white",
            labels: {
              value: {
                color: "white",
                font: {
                  weight: "bold",
                  size: 15,
                },
              },
            },
            formatter: function (value) {
              if (value > 0) {
                return value + " Org";
              } else {
                return "";
              }
            },
          },
        },
      },
    };

    var ctx = document
      .querySelector(".chart-" + dataValues.name.toLowerCase())
      .getContext("2d");

    new Chart(ctx, config);
  }

  function createChartLegend() {
    let legendHtml = `<div class="col-xs-8 col-md-4 col-xs-offset-2 col-md-offset-0 text-center">
                          <div class="col-xs-2" style="margin-top:5px; width: 20px; height: 10px; background-color: rgb(51, 204, 51);"></div>
                          <p class="col-xs-10">Sangat Puas</p>
                      </div>
                      <div class="col-xs-8 col-md-4 col-xs-offset-2 col-md-offset-0 text-center">
                          <div class="col-xs-2" style="margin-top:5px; width: 20px; height: 10px; background-color: rgb(255, 99, 132);"></div>
                          <p class="col-xs-10">Tidak Puas</p>
                      </div>`;

    return legendHtml;
  }
};
