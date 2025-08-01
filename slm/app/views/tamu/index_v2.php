<?php $post_url = ''; ?>

<div class="form-content">
    <div class="row">
        <div class="col-sm-12" id="msg-info">
            <?php
            Flasher::msgInfo();
            ?>
        </div>

        <form id="formID" action="<?= BASEURL; ?>/tamu/input" method="post">

            <section class="title-section">
                <div class="col-xs-12 col-sm-12 text-center mb-10">
                    <h3><strong>SURVEY KEPUASAN TAMU MESS</strong></h3>
                    <h4><?= NAMA_PT; ?></h4>
                </div>
            </section>

            <section class="content-section">
                 <!-- Dropdown lokasi di tengah dan lebih kecil -->
            <div class="row" style="justify-content: center; display: flex;">
              <div class="col-xs-12 col-sm-12 text-center mb-10">
                <label><strong>Lokasi Mess</strong></label>
                <div class="pilihan-lokasi" style="display: flex; justify-content: center; gap: 30px;">
                  <div class="lokasi-item" data-value="Mess Direksi" tabindex="0">
                    <img src="<?= BASEURL; ?>/assets/icons/transport-logo-clipart-7.png" alt="Mess Direksi" width="80px">
                    <div>Mess Direksi</div>
                  </div>
                  <div class="lokasi-item" data-value="Manager Estate" tabindex="0">
                    <img src="<?= BASEURL; ?>/assets/icons/logo-tempat-tidur-4.jpg" alt="Manager Estate" width="80px">
                    <div>Manager Estate</div>
                  </div>
                  <div class="lokasi-item" data-value="G6 Estate" tabindex="0">
                    <img src="<?= BASEURL; ?>/assets/icons/logo-tempat-tidur-4.jpg" alt="G6 Estate" width="80px">
                    <div>G6 Estate</div>
                  </div>
                  <div class="lokasi-item" data-value="Manager PKS" tabindex="0">
                    <img src="<?= BASEURL; ?>/assets/icons/logo-tempat-tidur-17.jpg" alt="Manager PKS" width="80px">
                    <div>Manager PKS</div>
                  </div>
                  <div class="lokasi-item" data-value="G6 PKS" tabindex="0">
                    <img src="<?= BASEURL; ?>/assets/icons/logo-tempat-tidur-17.jpg" alt="G6 PKS" width="80px">
                    <div>G6 PKS</div>
                  </div>
                </div>
                <input type="hidden" id="lokasi" name="lokasi" required>
                <div id="error-lokasi" class="text-danger text-center" style="display:none; margin-top:10px; font-weight:bold;"></div>
              </div>
            </div>
            <!-- END dropdown lokasi -->
            <div class="col-xs-12 col-sm-12 text-center mb-10 mt-20">
                    <strong>Puaskah anda dengan pelayanan kami?</strong>
                </div>
                <div class="col-xs-12 col-sm-12 text-center mb-10 mt-20">
                    <div class="row" style="display: flex; justify-content: center; align-items: center;">
                        <div class="col-xs-6" style="max-width: 200px;">
                        <div class="kepuasan sangat-puas" data-key="pelayanan" data-value="1" data-id="1" data-text="Puas">
                                    <label class="label-kepuasan" data-value="" data-text="" for="kepuasan1">
                                        <img class="img-sangat-puas" src="<?= BASEURL; ?>/assets/icons/sangat_puas.png" alt="" width="100px">
                                        <h4 id="textKepuasan1" class="text-sangat-puas text-kepuasan">Puas</h4>
                                    </label>
                                </div>
                        </div>
                        <div class="col-xs-6" style="max-width: 200px;">
                        <div class="kepuasan tidak-puas" data-key="pelayanan" data-value="0" data-id="3" data-text="Tidak Puas">
                                    <label class="label-kepuasan" data-value="" data-text="" for="kepuasan3">
                                        <img class="img-tidak-puas" src="<?= BASEURL; ?>/assets/icons/tidak_puas.png" alt="" width="100px">
                                        <h4 id="textKepuasan3" class="text-tidak-puas text-kepuasan">Tidak Puas</h4>
                                    </label>
                                </div>
                        </div>
                    </div>
                </div>
            </section>

            <div id="pesan-terimakasih" class="text-success text-center" style="display:none; margin-top:10px; font-weight:bold;"></div>
            <div id="error-penilaian" class="text-danger text-center" style="display:none; margin-top:10px; font-weight:bold;"></div>

            <section class="content-section">
                <div class="col-xs-12 col-sm-12 text-center mb-10 mt-20">
                    <strong>Bagian mana anda tidak puas?</strong>
                </div>
                <div class="col-xs-12 col-sm-12 text-center mb-10 mt-20">
                    <div class="row" style="display: flex; justify-content: center; align-items: center;">
                        <div class="col-xs-4" style="max-width: 150px;">
                            <div class="saran saran-fasilitas" data-value="fasilitas" data-id="3">
                                <label class="label-kategori" for="saran-fasilitas">
                                    <img src="<?= BASEURL; ?>/assets/icons/fasilitas.png" alt="Fasilitas" width="80px">
                                    <div style="font-size: 16px; margin-top: 10px;">Fasilitas</div>
                                </label>
                            </div>
                        </div>
                        <div class="col-xs-4" style="max-width: 150px;">
                            <div class="saran saran-kebersihan" data-value="kebersihan">
                                <label class="label-kategori" for="saran-kebersihan">
                                    <img src="<?= BASEURL; ?>/assets/icons/kebersihan.png" alt="Kebersihan" width="80px">
                                    <div style="font-size: 16px; margin-top: 10px;">Kebersihan</div>
                                </label>
                            </div>
                        </div>
                        <div class="col-xs-4" style="max-width: 150px;">
                            <div class="saran saran-hidangan" data-value="hidangan">
                                <label class="label-kategori" for="saran-hidangan">
                                    <img src="<?= BASEURL; ?>/assets/icons/hidangan.png" alt="Hidangan" width="80px">
                                    <div style="font-size: 16px; margin-top: 10px;">Hidangan</div>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div id="error-saran" class="text-danger text-center" style="display:none; margin-top:10px; font-weight:bold;"></div>

            <div class="row" style="justify-content: center; display: flex;">
                <div class="col-xs-12 col-sm-6 text-center mb-10 mt-20">
                    <div class="form-group">
                        <label for="saran"><strong>Saran / Masukan</strong></label>
                        <textarea class="form-control" id="saran" name="saran" rows="3" style="margin: 0 auto;" placeholder="Tulis saran atau masukan Anda di sini..." required></textarea>
                    </div>
                </div>
            </div>
                <input type="hidden" name="submited_data">
                <button type="submit" class="col-xs-12 btn btn-primary">Save</button>
            </div>
    </div>
    </form>

</div>
<!-- <div class="table-content">
    <div class="row">
        <div class="col-sm-12" id="msg-info">
            <?php
            Flasher::msgInfo();
            ?>
        </div>

        <section class="title-section">
            <div class="col-xs-12 col-sm-12 text-center mb-10">
                <h4>Report Kepuasan Tamu</h4>
            </div>
            <div class="col-xs-12 text-center mb-10">
                <p>Pilih Tanggal Awal: <input id="startDate" type="text" name="startDate"></p>
                <p>Pilih Tanggal Akhir: <input id="endDate" type="text" name="endDate"></p>
                <button class="col-xs-12 btn btn-success" id="loadbtn">Load</button>
            </div>
        </section>

        <section class="table-section">

        </section>


    </div>

</div> -->
</div>
</div>