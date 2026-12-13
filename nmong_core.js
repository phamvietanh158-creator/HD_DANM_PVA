/* ═══════════════════════════════════════════════════════════════════
   nmong_core.js — LÕI DÙNG CHUNG cho toàn bộ đồ án nền móng
   Nạp bằng <script src="…/nmong_core.js"></script> TRƯỚC script của module.
   Chạy offline khi mở file trực tiếp (không cần máy chủ).

   Chứa:  DB      : bảng địa chất 112 số hiệu (1–72 đất dính, 73–112 đất rời)
          DB_DE   : 210 đề bài (tải trọng Phần 1 + 3 lớp đất)
          NM      : hàm dùng chung (đọc/ghi localStorage, nạp đề, thanh chọn đề)

   Quy ước khóa localStorage:  nmong_p1 (Phần 1) · nmong_p2 (Phần 2) · nmong_p3 (Phần 3)
   ═══════════════════════════════════════════════════════════════════ */

var DB={
73:{t:'r',W:22.9,g:17.5,del:2.63,phi:28.17,c:0,qc:2.25,N:7},74:{t:'r',W:24.3,g:17.3,del:2.62,phi:28.5,c:0,qc:2.30,N:7},75:{t:'r',W:23.6,g:17.4,del:2.63,phi:28.67,c:0,qc:2.40,N:7},76:{t:'r',W:25.2,g:17.6,del:2.62,phi:28.83,c:0,qc:2.45,N:7},77:{t:'r',W:19.7,g:18.1,del:2.64,phi:31.0,c:0,qc:6.10,N:21},78:{t:'r',W:18.2,g:18.4,del:2.65,phi:31.17,c:0,qc:6.30,N:21},79:{t:'r',W:17.8,g:18.2,del:2.63,phi:31.5,c:0,qc:6.50,N:21},80:{t:'r',W:19.3,g:18.3,del:2.64,phi:31.83,c:0,qc:6.60,N:21},81:{t:'r',W:18.6,g:17.8,del:2.64,phi:29.0,c:0,qc:2.85,N:8},82:{t:'r',W:19.4,g:17.9,del:2.63,phi:29.33,c:0,qc:2.95,N:8},83:{t:'r',W:21.2,g:18.0,del:2.63,phi:29.5,c:0,qc:3.10,N:8},84:{t:'r',W:20.8,g:17.7,del:2.64,phi:29.67,c:0,qc:3.20,N:8},85:{t:'r',W:18.4,g:18.9,del:2.64,phi:32.17,c:0,qc:7.00,N:23},86:{t:'r',W:17.8,g:18.7,del:2.63,phi:32.5,c:0,qc:7.10,N:23},87:{t:'r',W:18.2,g:18.8,del:2.65,phi:32.67,c:0,qc:7.40,N:24},88:{t:'r',W:17.5,g:18.6,del:2.64,phi:32.83,c:0,qc:7.60,N:24},89:{t:'r',W:22.1,g:18.5,del:2.63,phi:30.33,c:0,qc:4.20,N:9},90:{t:'r',W:21.9,g:18.3,del:2.64,phi:30.67,c:0,qc:4.30,N:9},91:{t:'r',W:24.4,g:18.0,del:2.65,phi:30.83,c:0,qc:4.50,N:9},92:{t:'r',W:23.7,g:17.9,del:2.63,phi:31.0,c:0,qc:4.60,N:9},93:{t:'r',W:17.6,g:19.2,del:2.64,phi:33.5,c:0,qc:8.30,N:26},94:{t:'r',W:16.4,g:19.3,del:2.64,phi:34.0,c:0,qc:8.50,N:26},95:{t:'r',W:17.2,g:19.0,del:2.65,phi:34.5,c:0,qc:8.60,N:27},96:{t:'r',W:18.8,g:19.1,del:2.63,phi:34.83,c:0,qc:8.80,N:27},97:{t:'r',W:14.4,g:19.6,del:2.65,phi:35.5,c:0,qc:15.20,N:31},98:{t:'r',W:13.8,g:19.4,del:2.63,phi:35.83,c:0,qc:15.70,N:32},99:{t:'r',W:13.2,g:19.6,del:2.64,phi:36.17,c:0,qc:16.10,N:33},100:{t:'r',W:13.5,g:19.5,del:2.65,phi:36.5,c:0,qc:16.40,N:33},101:{t:'r',W:17.4,g:19.5,del:2.64,phi:34.5,c:0,qc:9.30,N:28},102:{t:'r',W:16.5,g:19.4,del:2.64,phi:34.83,c:0,qc:9.50,N:28},103:{t:'r',W:18.7,g:19.2,del:2.65,phi:35.17,c:0,qc:9.60,N:29},104:{t:'r',W:16.4,g:19.3,del:2.66,phi:35.5,c:0,qc:9.80,N:29},105:{t:'r',W:15.5,g:19.7,del:2.64,phi:36.0,c:0,qc:17.00,N:34},106:{t:'r',W:14.3,g:19.8,del:2.65,phi:36.5,c:0,qc:16.20,N:34},107:{t:'r',W:15.1,g:19.6,del:2.63,phi:36.83,c:0,qc:17.50,N:35},108:{t:'r',W:14.8,g:19.9,del:2.64,phi:37.0,c:0,qc:17.80,N:36},109:{t:'r',W:14.6,g:20.2,del:2.65,phi:36.0,c:0,qc:19.50,N:41},110:{t:'r',W:15.1,g:19.9,del:2.65,phi:36.33,c:0,qc:19.80,N:41},111:{t:'r',W:13.2,g:19.8,del:2.66,phi:36.67,c:0,qc:20.40,N:42},112:{t:'r',W:13.9,g:20.0,del:2.66,phi:37.0,c:0,qc:21.30,N:42},
1:{t:'d',W:41.3,WL:38.7,WP:34.3,g:16.5,del:2.65,phi:0,c:0,qc:0.48,N:2},2:{t:'d',W:38.2,WL:35.6,WP:31.4,g:16.6,del:2.64,phi:0,c:0,qc:0.50,N:2},3:{t:'d',W:40.5,WL:37.4,WP:32.7,g:16.5,del:2.68,phi:0,c:0,qc:0.52,N:2},4:{t:'d',W:38.8,WL:36.3,WP:29.8,g:16.6,del:2.67,phi:0,c:0,qc:0.54,N:2},5:{t:'d',W:43.6,WL:41.3,WP:33.4,g:16.8,del:2.68,phi:0,c:0,qc:0.35,N:1},6:{t:'d',W:47.5,WL:44.8,WP:30.6,g:16.7,del:2.69,phi:0,c:0,qc:0.37,N:1},7:{t:'d',W:41.9,WL:38.1,WP:27.5,g:16.7,del:2.68,phi:0,c:0,qc:0.40,N:1},8:{t:'d',W:45.4,WL:42.9,WP:35.2,g:16.9,del:2.69,phi:0,c:0,qc:0.42,N:1},9:{t:'d',W:53.1,WL:47.5,WP:26.8,g:16.8,del:2.70,phi:0,c:0,qc:0.29,N:1},10:{t:'d',W:52.6,WL:46.7,WP:27.9,g:16.8,del:2.70,phi:0,c:0,qc:0.30,N:1},11:{t:'d',W:49.7,WL:45.2,WP:22.3,g:16.9,del:2.71,phi:0,c:0,qc:0.31,N:1},12:{t:'d',W:50.9,WL:40.8,WP:21.6,g:16.9,del:2.71,phi:0,c:0,qc:0.32,N:1},
13:{t:'d',W:35.5,WL:36.4,WP:32.6,g:17.0,del:2.64,phi:9.0,c:9,qc:1.02,N:6,ep:[1.039,0.988,0.948,0.916]},14:{t:'d',W:36.6,WL:37.9,WP:31.7,g:16.9,del:2.64,phi:9.25,c:9,qc:1.05,N:6,ep:[1.069,1.018,0.978,0.946]},15:{t:'d',W:34.4,WL:35.6,WP:28.9,g:17.0,del:2.66,phi:9.5,c:8,qc:1.08,N:6,ep:[1.038,0.987,0.947,0.915]},16:{t:'d',W:36.8,WL:37.4,WP:33.7,g:17.1,del:2.66,phi:9.67,c:8,qc:1.10,N:6,ep:[1.063,1.012,0.972,0.940]},
17:{t:'d',W:44.8,WL:48.2,WP:33.6,g:17.5,del:2.67,phi:7.5,c:11,qc:0.93,N:5,ep:[1.144,1.093,1.053,1.021]},18:{t:'d',W:43.3,WL:45.8,WP:33.4,g:17.6,del:2.69,phi:7.67,c:11,qc:0.95,N:5,ep:[1.125,1.074,1.034,1.002]},19:{t:'d',W:42.2,WL:44.1,WP:32.9,g:17.7,del:2.68,phi:7.83,c:10,qc:0.97,N:5,ep:[1.088,1.037,0.997,0.965]},20:{t:'d',W:44.8,WL:46.7,WP:34.2,g:17.6,del:2.67,phi:8.0,c:10,qc:0.98,N:5,ep:[1.132,1.081,1.041,1.009]},
21:{t:'d',W:45.6,WL:49.3,WP:29.6,g:17.5,del:2.71,phi:5.83,c:13,qc:0.84,N:5,ep:[1.190,1.139,1.099,1.067]},22:{t:'d',W:48.1,WL:51.5,WP:31.7,g:17.4,del:2.71,phi:6.0,c:13,qc:0.86,N:5,ep:[1.242,1.191,1.151,1.119]},23:{t:'d',W:47.2,WL:50.8,WP:26.5,g:17.4,del:2.72,phi:6.17,c:12,qc:0.88,N:5,ep:[1.236,1.185,1.145,1.113]},24:{t:'d',W:49.7,WL:52.4,WP:31.9,g:17.3,del:2.72,phi:6.33,c:12,qc:0.90,N:5,ep:[1.289,1.238,1.198,1.166]},
25:{t:'d',W:32.6,WL:35.1,WP:28.7,g:17.8,del:2.65,phi:12.0,c:12,qc:1.38,N:8,ep:[0.924,0.891,0.862,0.840]},26:{t:'d',W:32.4,WL:34.7,WP:28.5,g:17.8,del:2.66,phi:12.17,c:12,qc:1.40,N:8,ep:[0.929,0.896,0.867,0.845]},27:{t:'d',W:31.9,WL:33.4,WP:29.1,g:17.7,del:2.66,phi:12.33,c:11,qc:1.41,N:8,ep:[0.932,0.899,0.870,0.848]},28:{t:'d',W:32.4,WL:34.6,WP:27.9,g:17.9,del:2.67,phi:12.5,c:11,qc:1.43,N:8,ep:[0.925,0.892,0.863,0.841]},
29:{t:'d',W:31.2,WL:36.3,WP:23.5,g:17.9,del:2.69,phi:10.67,c:15,qc:1.30,N:7,ep:[0.920,0.885,0.855,0.831]},30:{t:'d',W:33.6,WL:38.5,WP:25.6,g:18.0,del:2.68,phi:10.83,c:15,qc:1.32,N:7,ep:[0.937,0.902,0.872,0.848]},31:{t:'d',W:33.5,WL:37.2,WP:26.8,g:18.0,del:2.69,phi:11.0,c:14,qc:1.34,N:7,ep:[0.943,0.908,0.878,0.854]},32:{t:'d',W:35.3,WL:39.3,WP:27.4,g:17.9,del:2.69,phi:11.17,c:14,qc:1.35,N:7,ep:[0.981,0.946,0.916,0.892]},
33:{t:'d',W:37.1,WL:46.9,WP:21.7,g:18.0,del:2.72,phi:9.25,c:18,qc:1.19,N:7,ep:[1.017,0.981,0.949,0.923]},34:{t:'d',W:38.7,WL:47.3,WP:23.8,g:17.9,del:2.72,phi:9.42,c:18,qc:1.21,N:7,ep:[1.053,1.017,0.985,0.959]},35:{t:'d',W:34.9,WL:43.8,WP:18.1,g:18.0,del:2.71,phi:9.0,c:17,qc:1.24,N:7,ep:[0.976,0.940,0.908,0.882]},36:{t:'d',W:36.2,WL:45.6,WP:17.5,g:18.0,del:2.71,phi:9.75,c:17,qc:1.28,N:7,ep:[0.996,0.960,0.928,0.902]},
37:{t:'d',W:27.2,WL:31.7,WP:25.2,g:18.3,del:2.66,phi:17.33,c:18,qc:2.05,N:14,ep:[0.811,0.784,0.760,0.740]},38:{t:'d',W:26.2,WL:29.5,WP:24.7,g:18.4,del:2.64,phi:17.5,c:18,qc:2.08,N:14,ep:[0.773,0.746,0.722,0.702]},39:{t:'d',W:29.6,WL:32.6,WP:28.2,g:18.4,del:2.65,phi:17.67,c:17,qc:2.14,N:15,ep:[0.829,0.802,0.778,0.758]},40:{t:'d',W:27.7,WL:30.3,WP:26.4,g:18.5,del:2.66,phi:17.83,c:17,qc:2.16,N:15,ep:[0.798,0.771,0.747,0.727]},
41:{t:'d',W:26.5,WL:37.6,WP:21.5,g:18.3,del:2.67,phi:15.58,c:21,qc:1.90,N:13,ep:[0.805,0.776,0.750,0.729]},42:{t:'d',W:29.0,WL:39.8,WP:23.6,g:18.4,del:2.68,phi:15.75,c:21,qc:1.92,N:13,ep:[0.838,0.809,0.783,0.762]},43:{t:'d',W:26.9,WL:35.5,WP:22.3,g:18.5,del:2.69,phi:15.92,c:20,qc:1.94,N:13,ep:[0.804,0.775,0.749,0.728]},44:{t:'d',W:29.6,WL:36.3,WP:25.8,g:18.5,del:2.68,phi:16.08,c:20,qc:1.97,N:13,ep:[0.836,0.807,0.781,0.760]},
45:{t:'d',W:31.5,WL:46.6,WP:24.5,g:18.6,del:2.69,phi:14.33,c:24,qc:1.70,N:12,ep:[0.857,0.825,0.798,0.776]},46:{t:'d',W:30.2,WL:45.7,WP:22.6,g:18.7,del:2.68,phi:14.5,c:24,qc:1.73,N:12,ep:[0.821,0.789,0.762,0.740]},47:{t:'d',W:28.7,WL:44.2,WP:20.4,g:18.8,del:2.70,phi:14.67,c:23,qc:1.75,N:12,ep:[0.803,0.771,0.744,0.722]},48:{t:'d',W:32.4,WL:47.1,WP:23.8,g:18.8,del:2.69,phi:14.83,c:23,qc:1.77,N:12,ep:[0.849,0.817,0.790,0.768]},
49:{t:'d',W:25.9,WL:29.7,WP:25.4,g:18.8,del:2.67,phi:19.75,c:22,qc:3.05,N:21,ep:[0.756,0.735,0.717,0.701]},50:{t:'d',W:25.6,WL:31.2,WP:24.8,g:18.9,del:2.64,phi:19.92,c:22,qc:3.09,N:21,ep:[0.722,0.701,0.683,0.667]},51:{t:'d',W:24.7,WL:30.4,WP:23.7,g:18.8,del:2.66,phi:20.08,c:21,qc:3.14,N:22,ep:[0.732,0.711,0.693,0.677]},52:{t:'d',W:22.8,WL:28.5,WP:21.7,g:18.9,del:2.68,phi:20.25,c:21,qc:3.17,N:22,ep:[0.709,0.688,0.670,0.654]},
53:{t:'d',W:29.7,WL:40.2,WP:28.4,g:19.3,del:2.68,phi:17.83,c:28,qc:2.75,N:19,ep:[0.767,0.745,0.724,0.706]},54:{t:'d',W:27.6,WL:39.3,WP:25.9,g:19.2,del:2.68,phi:18.0,c:28,qc:2.79,N:19,ep:[0.747,0.725,0.704,0.686]},55:{t:'d',W:29.5,WL:42.5,WP:27.2,g:19.0,del:2.67,phi:18.33,c:27,qc:2.85,N:20,ep:[0.786,0.764,0.743,0.725]},56:{t:'d',W:26.8,WL:38.1,WP:24.5,g:19.4,del:2.68,phi:18.5,c:27,qc:2.88,N:20,ep:[0.718,0.696,0.675,0.657]},
57:{t:'d',W:28.6,WL:46.9,WP:26.1,g:19.1,del:2.71,phi:16.08,c:34,qc:2.52,N:17,ep:[0.789,0.764,0.741,0.722]},58:{t:'d',W:25.8,WL:44.7,WP:22.8,g:19.2,del:2.71,phi:16.33,c:34,qc:2.55,N:17,ep:[0.740,0.715,0.692,0.673]},59:{t:'d',W:30.9,WL:48.4,WP:27.6,g:19.1,del:2.73,phi:16.67,c:33,qc:2.59,N:18,ep:[0.835,0.810,0.787,0.768]},60:{t:'d',W:29.7,WL:45.6,WP:26.2,g:19.2,del:2.73,phi:16.83,c:33,qc:2.62,N:18,ep:[0.808,0.783,0.760,0.741]},
61:{t:'d',W:23.6,WL:31.2,WP:25.7,g:19.2,del:2.67,phi:22.17,c:27,qc:6.02,N:27,ep:[0.693,0.676,0.661,0.650]},62:{t:'d',W:24.3,WL:29.2,WP:26.1,g:19.3,del:2.68,phi:22.42,c:26,qc:6.13,N:27,ep:[0.700,0.683,0.668,0.657]},63:{t:'d',W:22.0,WL:28.7,WP:23.8,g:19.3,del:2.67,phi:22.67,c:25,qc:6.26,N:28,ep:[0.662,0.645,0.630,0.619]},64:{t:'d',W:20.8,WL:30.1,WP:24.9,g:19.2,del:2.68,phi:22.83,c:25,qc:6.35,N:28,ep:[0.660,0.643,0.628,0.617]},
65:{t:'d',W:24.5,WL:37.4,WP:29.6,g:19.3,del:2.69,phi:19.92,c:33,qc:5.56,N:25,ep:[0.707,0.689,0.673,0.660]},66:{t:'d',W:26.9,WL:45.3,WP:31.5,g:19.3,del:2.69,phi:20.17,c:33,qc:5.65,N:25,ep:[0.741,0.723,0.707,0.694]},67:{t:'d',W:22.7,WL:41.6,WP:26.3,g:19.4,del:2.70,phi:20.33,c:32,qc:5.72,N:26,ep:[0.680,0.662,0.646,0.633]},68:{t:'d',W:25.8,WL:33.8,WP:26.1,g:19.4,del:2.70,phi:20.5,c:31,qc:5.81,N:26,ep:[0.723,0.705,0.689,0.676]},
69:{t:'d',W:26.2,WL:48.7,WP:29.4,g:19.3,del:2.73,phi:19.0,c:40,qc:5.08,N:23,ep:[0.755,0.736,0.719,0.705]},70:{t:'d',W:28.6,WL:50.1,WP:31.3,g:19.4,del:2.72,phi:19.25,c:40,qc:5.16,N:23,ep:[0.773,0.754,0.737,0.723]},71:{t:'d',W:27.4,WL:49.3,WP:30.8,g:19.5,del:2.73,phi:19.5,c:39,qc:5.25,N:24,ep:[0.754,0.735,0.718,0.704]},72:{t:'d',W:25.9,WL:54.3,WP:29.5,g:19.5,del:2.74,phi:19.75,c:38,qc:5.34,N:24,ep:[0.739,0.720,0.703,0.689]}
};

// ═══ DB ĐỀ BÀI: mỗi entry là số liệu đầu vào của 1 đề ═══
// Cấu trúc: {N0tt, M0tt, Q0tt, N0tc, M0tc, Q0tc, bc, lc, mnn,
//            soils:[{sh, h, name}, ...]}  (3 lớp đất)
var DB_DE={
  1:{N0tt:663,M0tt:86,Q0tt:14,N0tc:577,M0tc:75,Q0tc:12,bc:300,lc:350,mnn:6,soils:[{sh:22,h:1.2,name:'Sét-d.nhão'},{sh:50,h:3,name:'Á cát-n.cứng'},{sh:95,h:0,name:'C.vừa-ch.vừa'}]},
  2:{N0tt:727,M0tt:98,Q0tt:18,N0tc:632,M0tc:85,Q0tc:16,bc:300,lc:400,mnn:6.8,soils:[{sh:11,h:2.9,name:'Sét-nhão'},{sh:52,h:2.5,name:'Á cát-n.cứng'},{sh:107,h:0,name:'C.thô-chặt'}]},
  3:{N0tt:701,M0tt:95,Q0tt:16,N0tc:610,M0tc:83,Q0tc:14,bc:300,lc:350,mnn:5.6,soils:[{sh:77,h:4.5,name:'C.bụi-ch.vừa'},{sh:33,h:3.3,name:'Sét-d.mềm'},{sh:50,h:0,name:'Á cát-n.cứng'}]},
  4:{N0tt:762,M0tt:103,Q0tt:19,N0tc:663,M0tc:90,Q0tc:17,bc:300,lc:400,mnn:5.7,soils:[{sh:1,h:2.3,name:'Á cát-nhão'},{sh:94,h:3.6,name:'C.vừa-ch.vừa'},{sh:62,h:0,name:'Á cát-cứng'}]},
  5:{N0tt:769,M0tt:100,Q0tt:20,N0tc:669,M0tc:87,Q0tc:17,bc:300,lc:400,mnn:5.8,soils:[{sh:31,h:3.9,name:'Á sét-d.mềm'},{sh:79,h:3.2,name:'C.bụi-ch.vừa'},{sh:61,h:0,name:'Á cát-cứng'}]},
  6:{N0tt:637,M0tt:80,Q0tt:15,N0tc:554,M0tc:70,Q0tc:13,bc:250,lc:350,mnn:6.5,soils:[{sh:15,h:1.5,name:'Á cát-d.nhão'},{sh:30,h:2.6,name:'Á sét-d.mềm'},{sh:103,h:0,name:'C.thô-ch.vừa'}]},
  7:{N0tt:574,M0tt:69,Q0tt:11,N0tc:499,M0tc:60,Q0tc:10,bc:250,lc:350,mnn:4.5,soils:[{sh:26,h:1.6,name:'Á cát-d.mềm'},{sh:59,h:4,name:'Sét-n.cứng'},{sh:101,h:0,name:'C.thô-ch.vừa'}]},
  8:{N0tt:591,M0tt:77,Q0tt:15,N0tc:514,M0tc:67,Q0tc:13,bc:250,lc:350,mnn:6.1,soils:[{sh:3,h:1.8,name:'Á cát-nhão'},{sh:35,h:2.4,name:'Sét-d.mềm'},{sh:104,h:0,name:'C.thô-ch.vừa'}]},
  9:{N0tt:514,M0tt:67,Q0tt:17,N0tc:447,M0tc:58,Q0tc:15,bc:250,lc:300,mnn:5.6,soils:[{sh:44,h:4.4,name:'Á sét-d.cứng'},{sh:25,h:2.6,name:'Á cát-d.mềm'},{sh:102,h:0,name:'C.thô-ch.vừa'}]},
  10:{N0tt:583,M0tt:70,Q0tt:17,N0tc:507,M0tc:61,Q0tc:15,bc:250,lc:350,mnn:5.4,soils:[{sh:60,h:3.9,name:'Sét-n.cứng'},{sh:25,h:2.4,name:'Á cát-d.mềm'},{sh:97,h:0,name:'C.vừa-chặt'}]},
  11:{N0tt:730,M0tt:97,Q0tt:18,N0tc:635,M0tc:84,Q0tc:16,bc:300,lc:400,mnn:5.6,soils:[{sh:26,h:2.6,name:'Á cát-d.mềm'},{sh:57,h:4.1,name:'Sét-n.cứng'},{sh:105,h:0,name:'C.thô-chặt'}]},
  12:{N0tt:429,M0tt:49,Q0tt:9,N0tc:373,M0tc:43,Q0tc:8,bc:220,lc:250,mnn:4.5,soils:[{sh:3,h:1.5,name:'Á cát-nhão'},{sh:45,h:3.9,name:'Sét-d.cứng'},{sh:102,h:0,name:'C.thô-ch.vừa'}]},
  13:{N0tt:771,M0tt:108,Q0tt:19,N0tc:670,M0tc:94,Q0tc:17,bc:300,lc:400,mnn:5,soils:[{sh:9,h:1.9,name:'Sét-nhão'},{sh:87,h:3.2,name:'C.nhỏ-ch.vừa'},{sh:54,h:0,name:'Á sét-n.cứng'}]},
  14:{N0tt:701,M0tt:91,Q0tt:15,N0tc:610,M0tc:79,Q0tc:13,bc:300,lc:350,mnn:5.2,soils:[{sh:13,h:1.7,name:'Á cát-d.nhão'},{sh:80,h:3.5,name:'C.bụi-ch.vừa'},{sh:65,h:0,name:'Á sét-cứng'}]},
  15:{N0tt:482,M0tt:48,Q0tt:12,N0tc:419,M0tc:42,Q0tc:10,bc:250,lc:300,mnn:6,soils:[{sh:44,h:4.3,name:'Á sét-d.cứng'},{sh:15,h:2,name:'Á cát-d.nhão'},{sh:103,h:0,name:'C.thô-ch.vừa'}]},
  16:{N0tt:699,M0tt:98,Q0tt:17,N0tc:608,M0tc:85,Q0tc:15,bc:300,lc:350,mnn:5.8,soils:[{sh:95,h:3.6,name:'C.vừa-ch.vừa'},{sh:27,h:2.9,name:'Á cát-d.mềm'},{sh:55,h:0,name:'Á sét-n.cứng'}]},
  17:{N0tt:682,M0tt:89,Q0tt:15,N0tc:593,M0tc:77,Q0tc:13,bc:300,lc:350,mnn:4.8,soils:[{sh:31,h:1,name:'Á sét-d.mềm'},{sh:51,h:3.9,name:'Á cát-n.cứng'},{sh:98,h:0,name:'C.vừa-chặt'}]},
  18:{N0tt:676,M0tt:88,Q0tt:15,N0tc:588,M0tc:77,Q0tc:13,bc:300,lc:350,mnn:6.1,soils:[{sh:79,h:4.1,name:'C.bụi-ch.vừa'},{sh:32,h:3.4,name:'Á sét-d.mềm'},{sh:59,h:0,name:'Sét-n.cứng'}]},
  19:{N0tt:628,M0tt:78,Q0tt:15,N0tc:546,M0tc:68,Q0tc:13,bc:250,lc:350,mnn:5,soils:[{sh:17,h:1.8,name:'Á sét-d.nhão'},{sh:36,h:2.4,name:'Sét-d.mềm'},{sh:94,h:0,name:'C.vừa-ch.vừa'}]},
  20:{N0tt:678,M0tt:95,Q0tt:15,N0tc:590,M0tc:83,Q0tc:13,bc:300,lc:350,mnn:5,soils:[{sh:19,h:1.5,name:'Á sét-d.nhão'},{sh:49,h:3.2,name:'Á cát-n.cứng'},{sh:100,h:0,name:'C.vừa-chặt'}]},
  21:{N0tt:512,M0tt:61,Q0tt:11,N0tc:445,M0tc:53,Q0tc:10,bc:250,lc:300,mnn:4.9,soils:[{sh:38,h:3.4,name:'Á cát-d.cứng'},{sh:78,h:3.6,name:'C.bụi-ch.vừa'},{sh:99,h:0,name:'C.vừa-chặt'}]},
  22:{N0tt:681,M0tt:75,Q0tt:18,N0tc:592,M0tc:65,Q0tc:16,bc:300,lc:350,mnn:6.3,soils:[{sh:52,h:3.7,name:'Á cát-n.cứng'},{sh:35,h:3.2,name:'Sét-d.mềm'},{sh:102,h:0,name:'C.thô-ch.vừa'}]},
  23:{N0tt:692,M0tt:97,Q0tt:20,N0tc:602,M0tc:84,Q0tc:17,bc:300,lc:350,mnn:7.3,soils:[{sh:26,h:3.9,name:'Á cát-d.mềm'},{sh:93,h:2.9,name:'C.vừa-ch.vừa'},{sh:67,h:0,name:'Á sét-cứng'}]},
  24:{N0tt:687,M0tt:100,Q0tt:17,N0tc:597,M0tc:87,Q0tc:15,bc:300,lc:350,mnn:5.4,soils:[{sh:79,h:3.7,name:'C.bụi-ch.vừa'},{sh:25,h:2.9,name:'Á cát-d.mềm'},{sh:57,h:0,name:'Sét-n.cứng'}]},
  25:{N0tt:565,M0tt:62,Q0tt:16,N0tc:491,M0tc:54,Q0tc:14,bc:250,lc:350,mnn:6,soils:[{sh:37,h:3.2,name:'Á cát-d.cứng'},{sh:34,h:2.5,name:'Sét-d.mềm'},{sh:105,h:0,name:'C.thô-chặt'}]},
  26:{N0tt:667,M0tt:97,Q0tt:16,N0tc:580,M0tc:84,Q0tc:14,bc:300,lc:350,mnn:5.5,soils:[{sh:96,h:3.4,name:'C.vừa-ch.vừa'},{sh:15,h:2.5,name:'Á cát-d.nhão'},{sh:60,h:0,name:'Sét-n.cứng'}]},
  27:{N0tt:623,M0tt:69,Q0tt:17,N0tc:542,M0tc:60,Q0tc:15,bc:250,lc:350,mnn:6.1,soils:[{sh:54,h:4.6,name:'Á sét-n.cứng'},{sh:33,h:2.4,name:'Sét-d.mềm'},{sh:108,h:0,name:'C.thô-chặt'}]},
  28:{N0tt:676,M0tt:95,Q0tt:17,N0tc:588,M0tc:83,Q0tc:15,bc:300,lc:350,mnn:5.6,soils:[{sh:28,h:2.8,name:'Á cát-d.mềm'},{sh:47,h:3.2,name:'Sét-d.cứng'},{sh:99,h:0,name:'C.vừa-chặt'}]},
  29:{N0tt:664,M0tt:90,Q0tt:18,N0tc:577,M0tc:78,Q0tc:16,bc:300,lc:350,mnn:6.3,soils:[{sh:33,h:3.5,name:'Sét-d.mềm'},{sh:51,h:3.2,name:'Á cát-n.cứng'},{sh:103,h:0,name:'C.thô-ch.vừa'}]},
  30:{N0tt:670,M0tt:94,Q0tt:19,N0tc:583,M0tc:82,Q0tc:17,bc:300,lc:350,mnn:7.2,soils:[{sh:33,h:3.7,name:'Sét-d.mềm'},{sh:52,h:3.9,name:'Á cát-n.cứng'},{sh:102,h:0,name:'C.thô-ch.vừa'}]},
  31:{N0tt:685,M0tt:92,Q0tt:16,N0tc:596,M0tc:80,Q0tc:14,bc:300,lc:350,mnn:6.4,soils:[{sh:14,h:2.9,name:'Á cát-d.nhão'},{sh:77,h:3.4,name:'C.bụi-ch.vừa'},{sh:71,h:0,name:'Sét-cứng'}]},
  32:{N0tt:543,M0tt:65,Q0tt:16,N0tc:472,M0tc:57,Q0tc:14,bc:250,lc:300,mnn:5.6,soils:[{sh:57,h:3.8,name:'Sét-n.cứng'},{sh:30,h:3.1,name:'Á sét-d.mềm'},{sh:106,h:0,name:'C.thô-chặt'}]},
  33:{N0tt:433,M0tt:56,Q0tt:10,N0tc:377,M0tc:49,Q0tc:9,bc:220,lc:250,mnn:5,soils:[{sh:40,h:3,name:'Á cát-d.cứng'},{sh:77,h:4.2,name:'C.bụi-ch.vừa'},{sh:67,h:0,name:'Á sét-cứng'}]},
  34:{N0tt:602,M0tt:75,Q0tt:14,N0tc:523,M0tc:65,Q0tc:12,bc:250,lc:350,mnn:5.5,soils:[{sh:19,h:1.6,name:'Á sét-d.nhão'},{sh:26,h:2.5,name:'Á cát-d.mềm'},{sh:97,h:0,name:'C.vừa-chặt'}]},
  35:{N0tt:713,M0tt:100,Q0tt:17,N0tc:620,M0tc:87,Q0tc:15,bc:300,lc:350,mnn:5.8,soils:[{sh:80,h:4.2,name:'C.bụi-ch.vừa'},{sh:13,h:2,name:'Á cát-d.nhão'},{sh:53,h:0,name:'Á sét-n.cứng'}]},
  36:{N0tt:717,M0tt:100,Q0tt:19,N0tc:623,M0tc:87,Q0tc:17,bc:300,lc:350,mnn:5.8,soils:[{sh:3,h:2.4,name:'Á cát-nhão'},{sh:55,h:3.4,name:'Á sét-n.cứng'},{sh:98,h:0,name:'C.vừa-chặt'}]},
  37:{N0tt:435,M0tt:44,Q0tt:11,N0tc:378,M0tc:38,Q0tc:10,bc:220,lc:250,mnn:5.2,soils:[{sh:41,h:4.5,name:'Á sét-d.cứng'},{sh:36,h:2.5,name:'Sét-d.mềm'},{sh:99,h:0,name:'C.vừa-chặt'}]},
  38:{N0tt:705,M0tt:95,Q0tt:15,N0tc:613,M0tc:83,Q0tc:13,bc:300,lc:350,mnn:6,soils:[{sh:17,h:1.3,name:'Á sét-d.nhão'},{sh:88,h:3.3,name:'C.nhỏ-ch.vừa'},{sh:69,h:0,name:'Sét-cứng'}]},
  39:{N0tt:435,M0tt:50,Q0tt:9,N0tc:378,M0tc:43,Q0tc:8,bc:220,lc:250,mnn:4.8,soils:[{sh:43,h:3.3,name:'Á sét-d.cứng'},{sh:94,h:3.4,name:'C.vừa-ch.vừa'},{sh:72,h:0,name:'Sét-cứng'}]},
  40:{N0tt:642,M0tt:90,Q0tt:15,N0tc:558,M0tc:78,Q0tc:13,bc:300,lc:350,mnn:5.6,soils:[{sh:77,h:3.6,name:'C.bụi-ch.vừa'},{sh:27,h:3.1,name:'Á cát-d.mềm'},{sh:54,h:0,name:'Á sét-n.cứng'}]},
  41:{N0tt:791,M0tt:103,Q0tt:17,N0tc:688,M0tc:90,Q0tc:15,bc:300,lc:400,mnn:5.3,soils:[{sh:17,h:2.6,name:'Á sét-d.nhão'},{sh:86,h:2.8,name:'C.nhỏ-ch.vừa'},{sh:72,h:0,name:'Sét-cứng'}]},
  42:{N0tt:674,M0tt:94,Q0tt:17,N0tc:586,M0tc:82,Q0tc:15,bc:300,lc:350,mnn:5,soils:[{sh:79,h:3.8,name:'C.bụi-ch.vừa'},{sh:42,h:2.8,name:'Á sét-d.cứng'},{sh:64,h:0,name:'Á cát-cứng'}]},
  43:{N0tt:708,M0tt:106,Q0tt:18,N0tc:616,M0tc:92,Q0tc:16,bc:300,lc:350,mnn:5.4,soils:[{sh:87,h:3.5,name:'C.nhỏ-ch.vừa'},{sh:26,h:2.8,name:'Á cát-d.mềm'},{sh:58,h:0,name:'Sét-n.cứng'}]},
  44:{N0tt:629,M0tt:69,Q0tt:17,N0tc:547,M0tc:60,Q0tc:15,bc:250,lc:350,mnn:5.7,soils:[{sh:54,h:4.2,name:'Á sét-n.cứng'},{sh:36,h:3.2,name:'Sét-d.mềm'},{sh:101,h:0,name:'C.thô-ch.vừa'}]},
  45:{N0tt:531,M0tt:66,Q0tt:13,N0tc:462,M0tc:57,Q0tc:11,bc:250,lc:300,mnn:7.5,soils:[{sh:15,h:3.5,name:'Á cát-d.nhão'},{sh:55,h:3.8,name:'Á sét-n.cứng'},{sh:101,h:0,name:'C.thô-ch.vừa'}]},
  46:{N0tt:753,M0tt:98,Q0tt:17,N0tc:655,M0tc:85,Q0tc:15,bc:300,lc:400,mnn:6,soils:[{sh:10,h:2.7,name:'Sét-nhão'},{sh:56,h:3.9,name:'Á sét-n.cứng'},{sh:101,h:0,name:'C.thô-ch.vừa'}]},
  47:{N0tt:471,M0tt:61,Q0tt:10,N0tc:410,M0tc:53,Q0tc:9,bc:220,lc:250,mnn:4.2,soils:[{sh:28,h:1.5,name:'Á cát-d.mềm'},{sh:44,h:4.6,name:'Á sét-d.cứng'},{sh:96,h:0,name:'C.vừa-ch.vừa'}]},
  48:{N0tt:712,M0tt:103,Q0tt:16,N0tc:619,M0tc:90,Q0tc:14,bc:300,lc:350,mnn:5.9,soils:[{sh:93,h:3.8,name:'C.vừa-ch.vừa'},{sh:35,h:3,name:'Sét-d.mềm'},{sh:52,h:0,name:'Á cát-n.cứng'}]},
  49:{N0tt:467,M0tt:47,Q0tt:8,N0tc:406,M0tc:41,Q0tc:7,bc:220,lc:250,mnn:4.9,soils:[{sh:45,h:3.9,name:'Sét-d.cứng'},{sh:88,h:3.1,name:'C.nhỏ-ch.vừa'},{sh:49,h:0,name:'Á cát-n.cứng'}]},
  50:{N0tt:701,M0tt:95,Q0tt:19,N0tc:610,M0tc:83,Q0tc:17,bc:300,lc:350,mnn:6.9,soils:[{sh:25,h:3.8,name:'Á cát-d.mềm'},{sh:86,h:2.5,name:'C.nhỏ-ch.vừa'},{sh:69,h:0,name:'Sét-cứng'}]},
  51:{N0tt:656,M0tt:85,Q0tt:17,N0tc:570,M0tc:74,Q0tc:15,bc:300,lc:350,mnn:6,soils:[{sh:35,h:3.9,name:'Sét-d.mềm'},{sh:56,h:3.7,name:'Á sét-n.cứng'},{sh:63,h:0,name:'Á cát-cứng'}]},
  52:{N0tt:591,M0tt:71,Q0tt:17,N0tc:514,M0tc:62,Q0tc:15,bc:250,lc:350,mnn:6.3,soils:[{sh:55,h:4.4,name:'Á sét-n.cứng'},{sh:14,h:2,name:'Á cát-d.nhão'},{sh:104,h:0,name:'C.thô-ch.vừa'}]},
  53:{N0tt:678,M0tt:95,Q0tt:16,N0tc:590,M0tc:83,Q0tc:14,bc:300,lc:350,mnn:4.7,soils:[{sh:35,h:1.5,name:'Sét-d.mềm'},{sh:52,h:3.3,name:'Á cát-n.cứng'},{sh:106,h:0,name:'C.thô-chặt'}]},
  54:{N0tt:749,M0tt:105,Q0tt:19,N0tc:651,M0tc:91,Q0tc:17,bc:300,lc:400,mnn:6.2,soils:[{sh:2,h:2.7,name:'Á cát-nhão'},{sh:59,h:3.5,name:'Sét-n.cứng'},{sh:102,h:0,name:'C.thô-ch.vừa'}]},
  55:{N0tt:451,M0tt:59,Q0tt:10,N0tc:392,M0tc:51,Q0tc:9,bc:220,lc:250,mnn:4.1,soils:[{sh:47,h:3.1,name:'Sét-d.cứng'},{sh:50,h:3.6,name:'Á cát-n.cứng'},{sh:100,h:0,name:'C.vừa-chặt'}]},
  56:{N0tt:746,M0tt:108,Q0tt:19,N0tc:649,M0tc:94,Q0tc:17,bc:300,lc:400,mnn:5,soils:[{sh:5,h:1.6,name:'Á sét-nhão'},{sh:86,h:3,name:'C.nhỏ-ch.vừa'},{sh:58,h:0,name:'Sét-n.cứng'}]},
  57:{N0tt:464,M0tt:65,Q0tt:16,N0tc:403,M0tc:57,Q0tc:14,bc:220,lc:250,mnn:5.8,soils:[{sh:40,h:3.8,name:'Á cát-d.cứng'},{sh:29,h:3.2,name:'Á sét-d.mềm'},{sh:93,h:0,name:'C.vừa-ch.vừa'}]},
  58:{N0tt:651,M0tt:88,Q0tt:17,N0tc:566,M0tc:77,Q0tc:15,bc:300,lc:350,mnn:6.8,soils:[{sh:24,h:1.1,name:'Sét-d.nhão'},{sh:27,h:2.8,name:'Á cát-d.mềm'},{sh:98,h:0,name:'C.vừa-chặt'}]},
  59:{N0tt:538,M0tt:78,Q0tt:15,N0tc:468,M0tc:68,Q0tc:13,bc:250,lc:300,mnn:7,soils:[{sh:7,h:1.6,name:'Á sét-nhão'},{sh:27,h:2.5,name:'Á cát-d.mềm'},{sh:96,h:0,name:'C.vừa-ch.vừa'}]},
  60:{N0tt:684,M0tt:92,Q0tt:16,N0tc:595,M0tc:80,Q0tc:14,bc:300,lc:350,mnn:4.7,soils:[{sh:10,h:1.2,name:'Sét-nhão'},{sh:79,h:2.9,name:'C.bụi-ch.vừa'},{sh:50,h:0,name:'Á cát-n.cứng'}]},
  61:{N0tt:613,M0tt:86,Q0tt:21,N0tc:533,M0tc:75,Q0tc:18,bc:250,lc:350,mnn:6,soils:[{sh:49,h:3.2,name:'Á cát-n.cứng'},{sh:22,h:2.7,name:'Sét-d.nhão'},{sh:108,h:0,name:'C.thô-chặt'}]},
  62:{N0tt:431,M0tt:52,Q0tt:8,N0tc:375,M0tc:45,Q0tc:7,bc:220,lc:250,mnn:4.5,soils:[{sh:16,h:1.4,name:'Á cát-d.nhão'},{sh:47,h:4.3,name:'Sét-d.cứng'},{sh:93,h:0,name:'C.vừa-ch.vừa'}]},
  63:{N0tt:676,M0tt:84,Q0tt:15,N0tc:588,M0tc:73,Q0tc:13,bc:300,lc:350,mnn:5.5,soils:[{sh:5,h:2.4,name:'Á sét-nhão'},{sh:95,h:3.5,name:'C.vừa-ch.vừa'},{sh:70,h:0,name:'Sét-cứng'}]},
  64:{N0tt:763,M0tt:103,Q0tt:17,N0tc:663,M0tc:90,Q0tc:15,bc:300,lc:400,mnn:5.2,soils:[{sh:88,h:4.1,name:'C.nhỏ-ch.vừa'},{sh:14,h:2.6,name:'Á cát-d.nhão'},{sh:54,h:0,name:'Á sét-n.cứng'}]},
  65:{N0tt:447,M0tt:54,Q0tt:9,N0tc:389,M0tc:47,Q0tc:8,bc:220,lc:250,mnn:4.8,soils:[{sh:4,h:1.8,name:'Á cát-nhão'},{sh:41,h:4.1,name:'Á sét-d.cứng'},{sh:98,h:0,name:'C.vừa-chặt'}]},
  66:{N0tt:462,M0tt:51,Q0tt:13,N0tc:402,M0tc:44,Q0tc:11,bc:220,lc:250,mnn:5.7,soils:[{sh:37,h:3.7,name:'Á cát-d.cứng'},{sh:33,h:2.4,name:'Sét-d.mềm'},{sh:98,h:0,name:'C.vừa-chặt'}]},
  67:{N0tt:571,M0tt:74,Q0tt:12,N0tc:497,M0tc:64,Q0tc:10,bc:250,lc:350,mnn:4.5,soils:[{sh:20,h:1.1,name:'Á sét-d.nhão'},{sh:39,h:3.9,name:'Á cát-d.cứng'},{sh:94,h:0,name:'C.vừa-ch.vừa'}]},
  68:{N0tt:408,M0tt:53,Q0tt:9,N0tc:355,M0tc:46,Q0tc:8,bc:220,lc:250,mnn:4.4,soils:[{sh:42,h:3.1,name:'Á sét-d.cứng'},{sh:49,h:2.9,name:'Á cát-n.cứng'},{sh:107,h:0,name:'C.thô-chặt'}]},
  69:{N0tt:449,M0tt:56,Q0tt:10,N0tc:390,M0tc:49,Q0tc:9,bc:220,lc:250,mnn:4.8,soils:[{sh:37,h:3.2,name:'Á cát-d.cứng'},{sh:77,h:4,name:'C.bụi-ch.vừa'},{sh:57,h:0,name:'Sét-n.cứng'}]},
  70:{N0tt:571,M0tt:66,Q0tt:16,N0tc:497,M0tc:57,Q0tc:14,bc:250,lc:350,mnn:5.8,soils:[{sh:60,h:4.1,name:'Sét-n.cứng'},{sh:15,h:1.9,name:'Á cát-d.nhão'},{sh:67,h:0,name:'Á sét-cứng'}]},
  71:{N0tt:467,M0tt:56,Q0tt:9,N0tc:406,M0tc:49,Q0tc:8,bc:220,lc:250,mnn:5,soils:[{sh:24,h:1.7,name:'Sét-d.nhão'},{sh:43,h:4.3,name:'Á sét-d.cứng'},{sh:108,h:0,name:'C.thô-chặt'}]},
  72:{N0tt:726,M0tt:98,Q0tt:17,N0tc:631,M0tc:85,Q0tc:15,bc:300,lc:400,mnn:4.3,soils:[{sh:85,h:3.3,name:'C.nhỏ-ch.vừa'},{sh:58,h:3.6,name:'Sét-n.cứng'},{sh:61,h:0,name:'Á cát-cứng'}]},
  73:{N0tt:502,M0tt:55,Q0tt:14,N0tc:437,M0tc:48,Q0tc:12,bc:250,lc:300,mnn:6.2,soils:[{sh:40,h:3.5,name:'Á cát-d.cứng'},{sh:31,h:2,name:'Á sét-d.mềm'},{sh:94,h:0,name:'C.vừa-ch.vừa'}]},
  74:{N0tt:736,M0tt:110,Q0tt:18,N0tc:640,M0tc:96,Q0tc:16,bc:300,lc:400,mnn:5.2,soils:[{sh:21,h:1.4,name:'Sét-d.nhão'},{sh:93,h:2.7,name:'C.vừa-ch.vừa'},{sh:61,h:0,name:'Á cát-cứng'}]},
  75:{N0tt:674,M0tt:94,Q0tt:19,N0tc:586,M0tc:82,Q0tc:17,bc:300,lc:350,mnn:5,soils:[{sh:34,h:4.1,name:'Sét-d.mềm'},{sh:96,h:2.8,name:'C.vừa-ch.vừa'},{sh:59,h:0,name:'Sét-n.cứng'}]},
  76:{N0tt:528,M0tt:74,Q0tt:15,N0tc:459,M0tc:64,Q0tc:13,bc:250,lc:300,mnn:6.5,soils:[{sh:15,h:4.1,name:'Á cát-d.nhão'},{sh:85,h:3.4,name:'C.nhỏ-ch.vừa'},{sh:60,h:0,name:'Sét-n.cứng'}]},
  77:{N0tt:671,M0tt:87,Q0tt:21,N0tc:583,M0tc:76,Q0tc:18,bc:300,lc:350,mnn:6.2,soils:[{sh:51,h:3.6,name:'Á cát-n.cứng'},{sh:18,h:2.4,name:'Á sét-d.nhão'},{sh:100,h:0,name:'C.vừa-chặt'}]},
  78:{N0tt:761,M0tt:95,Q0tt:17,N0tc:662,M0tc:83,Q0tc:15,bc:300,lc:400,mnn:6,soils:[{sh:25,h:2.7,name:'Á cát-d.mềm'},{sh:80,h:2.7,name:'C.bụi-ch.vừa'},{sh:54,h:0,name:'Á sét-n.cứng'}]},
  79:{N0tt:527,M0tt:61,Q0tt:10,N0tc:458,M0tc:53,Q0tc:9,bc:250,lc:300,mnn:4.1,soils:[{sh:32,h:1.2,name:'Á sét-d.mềm'},{sh:40,h:3.4,name:'Á cát-d.cứng'},{sh:105,h:0,name:'C.thô-chặt'}]},
  80:{N0tt:482,M0tt:63,Q0tt:16,N0tc:419,M0tc:55,Q0tc:14,bc:250,lc:300,mnn:5.5,soils:[{sh:39,h:3.6,name:'Á cát-d.cứng'},{sh:30,h:3,name:'Á sét-d.mềm'},{sh:97,h:0,name:'C.vừa-chặt'}]},
  81:{N0tt:739,M0tt:96,Q0tt:17,N0tc:643,M0tc:83,Q0tc:15,bc:300,lc:400,mnn:5.8,soils:[{sh:7,h:2.8,name:'Á sét-nhão'},{sh:39,h:3,name:'Á cát-d.cứng'},{sh:95,h:0,name:'C.vừa-ch.vừa'}]},
  82:{N0tt:693,M0tt:97,Q0tt:17,N0tc:603,M0tc:84,Q0tc:15,bc:300,lc:350,mnn:5,soils:[{sh:1,h:1.3,name:'Á cát-nhão'},{sh:85,h:3.3,name:'C.nhỏ-ch.vừa'},{sh:57,h:0,name:'Sét-n.cứng'}]},
  83:{N0tt:761,M0tt:95,Q0tt:17,N0tc:662,M0tc:83,Q0tc:15,bc:300,lc:400,mnn:6.5,soils:[{sh:9,h:2.6,name:'Sét-nhão'},{sh:38,h:4,name:'Á cát-d.cứng'},{sh:93,h:0,name:'C.vừa-ch.vừa'}]},
  84:{N0tt:701,M0tt:88,Q0tt:18,N0tc:610,M0tc:77,Q0tc:16,bc:300,lc:350,mnn:5.3,soils:[{sh:30,h:3.9,name:'Á sét-d.mềm'},{sh:50,h:3.7,name:'Á cát-n.cứng'},{sh:106,h:0,name:'C.thô-chặt'}]},
  85:{N0tt:783,M0tt:106,Q0tt:19,N0tc:681,M0tc:92,Q0tc:17,bc:300,lc:400,mnn:6.1,soils:[{sh:8,h:2.2,name:'Á sét-nhão'},{sh:40,h:3.8,name:'Á cát-d.cứng'},{sh:106,h:0,name:'C.thô-chặt'}]},
  86:{N0tt:613,M0tt:80,Q0tt:15,N0tc:533,M0tc:70,Q0tc:13,bc:250,lc:350,mnn:7.2,soils:[{sh:1,h:1.3,name:'Á cát-nhão'},{sh:34,h:2.1,name:'Sét-d.mềm'},{sh:96,h:0,name:'C.vừa-ch.vừa'}]},
  87:{N0tt:791,M0tt:119,Q0tt:19,N0tc:688,M0tc:103,Q0tc:17,bc:300,lc:400,mnn:5.5,soils:[{sh:33,h:1.1,name:'Sét-d.mềm'},{sh:96,h:2.9,name:'C.vừa-ch.vừa'},{sh:66,h:0,name:'Á sét-cứng'}]},
  88:{N0tt:584,M0tt:73,Q0tt:18,N0tc:508,M0tc:63,Q0tc:16,bc:250,lc:350,mnn:5.5,soils:[{sh:55,h:3.8,name:'Á sét-n.cứng'},{sh:26,h:2.8,name:'Á cát-d.mềm'},{sh:65,h:0,name:'Á sét-cứng'}]},
  89:{N0tt:665,M0tt:86,Q0tt:17,N0tc:578,M0tc:75,Q0tc:15,bc:300,lc:350,mnn:6.2,soils:[{sh:20,h:1.3,name:'Á sét-d.nhão'},{sh:25,h:2.6,name:'Á cát-d.mềm'},{sh:106,h:0,name:'C.thô-chặt'}]},
  90:{N0tt:688,M0tt:89,Q0tt:22,N0tc:598,M0tc:77,Q0tc:19,bc:300,lc:350,mnn:5.4,soils:[{sh:52,h:3.8,name:'Á cát-n.cứng'},{sh:17,h:2.2,name:'Á sét-d.nhão'},{sh:96,h:0,name:'C.vừa-ch.vừa'}]},
  91:{N0tt:524,M0tt:68,Q0tt:12,N0tc:456,M0tc:59,Q0tc:10,bc:250,lc:300,mnn:4.7,soils:[{sh:37,h:4.1,name:'Á cát-d.cứng'},{sh:86,h:3.2,name:'C.nhỏ-ch.vừa'},{sh:67,h:0,name:'Á sét-cứng'}]},
  92:{N0tt:742,M0tt:100,Q0tt:18,N0tc:645,M0tc:87,Q0tc:16,bc:300,lc:400,mnn:6.3,soils:[{sh:9,h:2.5,name:'Sét-nhão'},{sh:96,h:2.9,name:'C.vừa-ch.vừa'},{sh:59,h:0,name:'Sét-n.cứng'}]},
  93:{N0tt:744,M0tt:112,Q0tt:19,N0tc:647,M0tc:97,Q0tc:17,bc:300,lc:400,mnn:6.5,soils:[{sh:22,h:2.8,name:'Sét-d.nhão'},{sh:79,h:3.1,name:'C.bụi-ch.vừa'},{sh:57,h:0,name:'Sét-n.cứng'}]},
  94:{N0tt:756,M0tt:91,Q0tt:16,N0tc:657,M0tc:79,Q0tc:14,bc:300,lc:400,mnn:6.5,soils:[{sh:35,h:2.9,name:'Sét-d.mềm'},{sh:54,h:4.1,name:'Á sét-n.cứng'},{sh:101,h:0,name:'C.thô-ch.vừa'}]},
  95:{N0tt:497,M0tt:60,Q0tt:10,N0tc:432,M0tc:52,Q0tc:9,bc:250,lc:300,mnn:5.1,soils:[{sh:44,h:3.8,name:'Á sét-d.cứng'},{sh:93,h:2.7,name:'C.vừa-ch.vừa'},{sh:63,h:0,name:'Á cát-cứng'}]},
  96:{N0tt:682,M0tt:85,Q0tt:16,N0tc:593,M0tc:74,Q0tc:14,bc:300,lc:350,mnn:6.3,soils:[{sh:30,h:2.7,name:'Á sét-d.mềm'},{sh:58,h:3.6,name:'Sét-n.cứng'},{sh:106,h:0,name:'C.thô-chặt'}]},
  97:{N0tt:714,M0tt:93,Q0tt:19,N0tc:621,M0tc:81,Q0tc:17,bc:300,lc:350,mnn:5.9,soils:[{sh:32,h:4.1,name:'Á sét-d.mềm'},{sh:39,h:3.6,name:'Á cát-d.cứng'},{sh:98,h:0,name:'C.vừa-chặt'}]},
  98:{N0tt:635,M0tt:92,Q0tt:18,N0tc:552,M0tc:80,Q0tc:16,bc:250,lc:350,mnn:7.3,soils:[{sh:31,h:3.7,name:'Á sét-d.mềm'},{sh:78,h:3.3,name:'C.bụi-ch.vừa'},{sh:58,h:0,name:'Sét-n.cứng'}]},
  99:{N0tt:733,M0tt:103,Q0tt:17,N0tc:637,M0tc:90,Q0tc:15,bc:300,lc:400,mnn:6.5,soils:[{sh:19,h:3,name:'Á sét-d.nhão'},{sh:46,h:3.8,name:'Sét-d.cứng'},{sh:100,h:0,name:'C.vừa-chặt'}]},
  100:{N0tt:619,M0tt:84,Q0tt:16,N0tc:538,M0tc:73,Q0tc:14,bc:250,lc:350,mnn:6.1,soils:[{sh:13,h:1,name:'Á cát-d.nhão'},{sh:34,h:3.2,name:'Sét-d.mềm'},{sh:100,h:0,name:'C.vừa-chặt'}]},
  101:{N0tt:413,M0tt:50,Q0tt:8,N0tc:359,M0tc:43,Q0tc:7,bc:220,lc:250,mnn:5.7,soils:[{sh:48,h:4.1,name:'Sét-d.cứng'},{sh:95,h:3.9,name:'C.vừa-ch.vừa'},{sh:106,h:0,name:'C.thô-chặt'}]},
  102:{N0tt:765,M0tt:107,Q0tt:22,N0tc:665,M0tc:93,Q0tc:19,bc:300,lc:400,mnn:6.1,soils:[{sh:35,h:4.1,name:'Sét-d.mềm'},{sh:80,h:2.6,name:'C.bụi-ch.vừa'},{sh:62,h:0,name:'Á cát-cứng'}]},
  103:{N0tt:722,M0tt:90,Q0tt:15,N0tc:628,M0tc:78,Q0tc:13,bc:300,lc:400,mnn:5.7,soils:[{sh:86,h:3.9,name:'C.nhỏ-ch.vừa'},{sh:30,h:2.3,name:'Á sét-d.mềm'},{sh:59,h:0,name:'Sét-n.cứng'}]},
  104:{N0tt:635,M0tt:89,Q0tt:14,N0tc:552,M0tc:77,Q0tc:12,bc:250,lc:350,mnn:5,soils:[{sh:15,h:1.8,name:'Á cát-d.nhão'},{sh:53,h:4.2,name:'Á sét-n.cứng'},{sh:107,h:0,name:'C.thô-chặt'}]},
  105:{N0tt:602,M0tt:72,Q0tt:14,N0tc:523,M0tc:63,Q0tc:12,bc:250,lc:350,mnn:6.3,soils:[{sh:10,h:1.3,name:'Sét-nhão'},{sh:25,h:2.6,name:'Á cát-d.mềm'},{sh:94,h:0,name:'C.vừa-ch.vừa'}]},
  106:{N0tt:435,M0tt:54,Q0tt:10,N0tc:378,M0tc:47,Q0tc:9,bc:220,lc:250,mnn:3.8,soils:[{sh:48,h:2.8,name:'Sét-d.cứng'},{sh:53,h:3.4,name:'Á sét-n.cứng'},{sh:104,h:0,name:'C.thô-ch.vừa'}]},
  107:{N0tt:584,M0tt:79,Q0tt:15,N0tc:508,M0tc:69,Q0tc:13,bc:250,lc:350,mnn:7.8,soils:[{sh:5,h:1.3,name:'Á sét-nhão'},{sh:26,h:2.5,name:'Á cát-d.mềm'},{sh:103,h:0,name:'C.thô-ch.vừa'}]},
  108:{N0tt:774,M0tt:116,Q0tt:20,N0tc:673,M0tc:101,Q0tc:17,bc:300,lc:400,mnn:5,soils:[{sh:88,h:3.2,name:'C.nhỏ-ch.vừa'},{sh:37,h:3.7,name:'Á cát-d.cứng'},{sh:101,h:0,name:'C.thô-ch.vừa'}]},
  109:{N0tt:682,M0tt:102,Q0tt:18,N0tc:593,M0tc:89,Q0tc:16,bc:300,lc:350,mnn:4.6,soils:[{sh:78,h:3.6,name:'C.bụi-ch.vừa'},{sh:45,h:3.1,name:'Sét-d.cứng'},{sh:97,h:0,name:'C.vừa-chặt'}]},
  110:{N0tt:562,M0tt:65,Q0tt:16,N0tc:489,M0tc:57,Q0tc:14,bc:250,lc:350,mnn:6,soils:[{sh:58,h:4,name:'Sét-n.cứng'},{sh:29,h:2.9,name:'Á sét-d.mềm'},{sh:105,h:0,name:'C.thô-chặt'}]},
  111:{N0tt:730,M0tt:106,Q0tt:19,N0tc:635,M0tc:92,Q0tc:17,bc:300,lc:400,mnn:4.7,soils:[{sh:77,h:3.4,name:'C.bụi-ch.vừa'},{sh:46,h:3.5,name:'Sét-d.cứng'},{sh:68,h:0,name:'Á sét-cứng'}]},
  112:{N0tt:725,M0tt:105,Q0tt:21,N0tc:630,M0tc:91,Q0tc:18,bc:300,lc:400,mnn:7.2,soils:[{sh:31,h:3.7,name:'Á sét-d.mềm'},{sh:87,h:3.5,name:'C.nhỏ-ch.vừa'},{sh:70,h:0,name:'Sét-cứng'}]},
  113:{N0tt:462,M0tt:62,Q0tt:11,N0tc:402,M0tc:54,Q0tc:10,bc:220,lc:250,mnn:4.9,soils:[{sh:41,h:3.8,name:'Á sét-d.cứng'},{sh:94,h:3.2,name:'C.vừa-ch.vừa'},{sh:72,h:0,name:'Sét-cứng'}]},
  114:{N0tt:695,M0tt:108,Q0tt:19,N0tc:604,M0tc:94,Q0tc:17,bc:300,lc:350,mnn:4.4,soils:[{sh:87,h:3,name:'C.nhỏ-ch.vừa'},{sh:38,h:3.3,name:'Á cát-d.cứng'},{sh:69,h:0,name:'Sét-cứng'}]},
  115:{N0tt:534,M0tt:67,Q0tt:12,N0tc:464,M0tc:58,Q0tc:10,bc:250,lc:300,mnn:4.2,soils:[{sh:8,h:1,name:'Á sét-nhão'},{sh:37,h:3.8,name:'Á cát-d.cứng'},{sh:106,h:0,name:'C.thô-chặt'}]},
  116:{N0tt:770,M0tt:96,Q0tt:18,N0tc:670,M0tc:83,Q0tc:16,bc:300,lc:400,mnn:6.6,soils:[{sh:34,h:2.4,name:'Sét-d.mềm'},{sh:50,h:3,name:'Á cát-n.cứng'},{sh:97,h:0,name:'C.vừa-chặt'}]},
  117:{N0tt:665,M0tt:96,Q0tt:18,N0tc:578,M0tc:83,Q0tc:16,bc:300,lc:350,mnn:6,soils:[{sh:4,h:2.5,name:'Á cát-nhão'},{sh:44,h:3,name:'Á sét-d.cứng'},{sh:103,h:0,name:'C.thô-ch.vừa'}]},
  118:{N0tt:501,M0tt:50,Q0tt:13,N0tc:436,M0tc:43,Q0tc:11,bc:250,lc:300,mnn:5.8,soils:[{sh:42,h:4.1,name:'Á sét-d.cứng'},{sh:34,h:2.2,name:'Sét-d.mềm'},{sh:107,h:0,name:'C.thô-chặt'}]},
  119:{N0tt:646,M0tt:78,Q0tt:19,N0tc:562,M0tc:68,Q0tc:17,bc:300,lc:350,mnn:6.1,soils:[{sh:50,h:3.5,name:'Á cát-n.cứng'},{sh:29,h:3,name:'Á sét-d.mềm'},{sh:93,h:0,name:'C.vừa-ch.vừa'}]},
  120:{N0tt:620,M0tt:90,Q0tt:17,N0tc:539,M0tc:78,Q0tc:15,bc:250,lc:350,mnn:6.5,soils:[{sh:21,h:1.5,name:'Sét-d.nhão'},{sh:32,h:2.5,name:'Á sét-d.mềm'},{sh:101,h:0,name:'C.thô-ch.vừa'}]},
  121:{N0tt:425,M0tt:49,Q0tt:8,N0tc:370,M0tc:43,Q0tc:7,bc:220,lc:250,mnn:4.6,soils:[{sh:7,h:0.9,name:'Á sét-nhão'},{sh:46,h:4.4,name:'Sét-d.cứng'},{sh:104,h:0,name:'C.thô-ch.vừa'}]},
  122:{N0tt:717,M0tt:97,Q0tt:18,N0tc:623,M0tc:84,Q0tc:16,bc:300,lc:350,mnn:6.1,soils:[{sh:2,h:2.9,name:'Á cát-nhão'},{sh:41,h:3.1,name:'Á sét-d.cứng'},{sh:107,h:0,name:'C.thô-chặt'}]},
  123:{N0tt:756,M0tt:102,Q0tt:17,N0tc:657,M0tc:89,Q0tc:15,bc:300,lc:400,mnn:7,soils:[{sh:23,h:2.2,name:'Sét-d.nhão'},{sh:42,h:3.3,name:'Á sét-d.cứng'},{sh:107,h:0,name:'C.thô-chặt'}]},
  124:{N0tt:483,M0tt:58,Q0tt:12,N0tc:420,M0tc:50,Q0tc:10,bc:250,lc:300,mnn:7,soils:[{sh:13,h:3.6,name:'Á cát-d.nhão'},{sh:58,h:2.9,name:'Sét-n.cứng'},{sh:99,h:0,name:'C.vừa-chặt'}]},
  125:{N0tt:741,M0tt:100,Q0tt:17,N0tc:644,M0tc:87,Q0tc:15,bc:300,lc:400,mnn:5.6,soils:[{sh:94,h:4,name:'C.vừa-ch.vừa'},{sh:31,h:2.4,name:'Á sét-d.mềm'},{sh:56,h:0,name:'Á sét-n.cứng'}]},
  126:{N0tt:684,M0tt:96,Q0tt:17,N0tc:595,M0tc:83,Q0tc:15,bc:300,lc:350,mnn:5.7,soils:[{sh:6,h:2.7,name:'Á sét-nhão'},{sh:60,h:3.3,name:'Sét-n.cứng'},{sh:99,h:0,name:'C.vừa-chặt'}]},
  127:{N0tt:654,M0tt:98,Q0tt:17,N0tc:569,M0tc:85,Q0tc:15,bc:300,lc:350,mnn:6,soils:[{sh:78,h:4,name:'C.bụi-ch.vừa'},{sh:29,h:3.5,name:'Á sét-d.mềm'},{sh:49,h:0,name:'Á cát-n.cứng'}]},
  128:{N0tt:715,M0tt:97,Q0tt:18,N0tc:622,M0tc:84,Q0tc:16,bc:300,lc:350,mnn:6.5,soils:[{sh:8,h:2.6,name:'Á sét-nhão'},{sh:46,h:3.6,name:'Sét-d.cứng'},{sh:100,h:0,name:'C.vừa-chặt'}]},
  129:{N0tt:753,M0tt:105,Q0tt:17,N0tc:655,M0tc:91,Q0tc:15,bc:300,lc:400,mnn:4.6,soils:[{sh:29,h:1.7,name:'Á sét-d.mềm'},{sh:95,h:3.4,name:'C.vừa-ch.vừa'},{sh:62,h:0,name:'Á cát-cứng'}]},
  130:{N0tt:765,M0tt:107,Q0tt:19,N0tc:665,M0tc:93,Q0tc:17,bc:300,lc:400,mnn:5.6,soils:[{sh:6,h:2.3,name:'Á sét-nhão'},{sh:77,h:2.9,name:'C.bụi-ch.vừa'},{sh:69,h:0,name:'Sét-cứng'}]},
  131:{N0tt:622,M0tt:81,Q0tt:13,N0tc:541,M0tc:70,Q0tc:11,bc:250,lc:350,mnn:4.8,soils:[{sh:23,h:1.9,name:'Sét-d.nhão'},{sh:54,h:3.8,name:'Á sét-n.cứng'},{sh:102,h:0,name:'C.thô-ch.vừa'}]},
  132:{N0tt:682,M0tt:102,Q0tt:21,N0tc:593,M0tc:89,Q0tc:18,bc:300,lc:350,mnn:5.2,soils:[{sh:30,h:4,name:'Á sét-d.mềm'},{sh:95,h:3.2,name:'C.vừa-ch.vừa'},{sh:71,h:0,name:'Sét-cứng'}]},
  133:{N0tt:705,M0tt:85,Q0tt:17,N0tc:613,M0tc:74,Q0tc:15,bc:300,lc:350,mnn:7.3,soils:[{sh:34,h:3.6,name:'Sét-d.mềm'},{sh:41,h:4.2,name:'Á sét-d.cứng'},{sh:103,h:0,name:'C.thô-ch.vừa'}]},
  134:{N0tt:738,M0tt:96,Q0tt:20,N0tc:642,M0tc:83,Q0tc:17,bc:300,lc:400,mnn:5.7,soils:[{sh:26,h:3.5,name:'Á cát-d.mềm'},{sh:42,h:3.5,name:'Á sét-d.cứng'},{sh:101,h:0,name:'C.thô-ch.vừa'}]},
  135:{N0tt:656,M0tt:98,Q0tt:17,N0tc:570,M0tc:85,Q0tc:15,bc:300,lc:350,mnn:4.8,soils:[{sh:80,h:4.1,name:'C.bụi-ch.vừa'},{sh:41,h:2.6,name:'Á sét-d.cứng'},{sh:98,h:0,name:'C.vừa-chặt'}]},
  136:{N0tt:458,M0tt:57,Q0tt:10,N0tc:398,M0tc:50,Q0tc:9,bc:220,lc:250,mnn:5.2,soils:[{sh:39,h:3.5,name:'Á cát-d.cứng'},{sh:78,h:4.5,name:'C.bụi-ch.vừa'},{sh:99,h:0,name:'C.vừa-chặt'}]},
  137:{N0tt:736,M0tt:103,Q0tt:18,N0tc:640,M0tc:90,Q0tc:16,bc:300,lc:400,mnn:5.6,soils:[{sh:10,h:2.4,name:'Sét-nhão'},{sh:42,h:3.5,name:'Á sét-d.cứng'},{sh:102,h:0,name:'C.thô-ch.vừa'}]},
  138:{N0tt:733,M0tt:103,Q0tt:21,N0tc:637,M0tc:90,Q0tc:18,bc:300,lc:400,mnn:6,soils:[{sh:29,h:3.6,name:'Á sét-d.mềm'},{sh:47,h:3.9,name:'Sét-d.cứng'},{sh:102,h:0,name:'C.thô-ch.vừa'}]},
  139:{N0tt:657,M0tt:82,Q0tt:14,N0tc:571,M0tc:71,Q0tc:12,bc:300,lc:350,mnn:6.1,soils:[{sh:15,h:2.4,name:'Á cát-d.nhão'},{sh:45,h:3.9,name:'Sét-d.cứng'},{sh:108,h:0,name:'C.thô-chặt'}]},
  140:{N0tt:623,M0tt:62,Q0tt:15,N0tc:542,M0tc:54,Q0tc:13,bc:250,lc:350,mnn:6,soils:[{sh:59,h:4.5,name:'Sét-n.cứng'},{sh:31,h:2.6,name:'Á sét-d.mềm'},{sh:107,h:0,name:'C.thô-chặt'}]},
  141:{N0tt:654,M0tt:85,Q0tt:16,N0tc:569,M0tc:74,Q0tc:14,bc:300,lc:350,mnn:6.8,soils:[{sh:14,h:1.7,name:'Á cát-d.nhão'},{sh:33,h:2.1,name:'Sét-d.mềm'},{sh:99,h:0,name:'C.vừa-chặt'}]},
  142:{N0tt:709,M0tt:99,Q0tt:17,N0tc:617,M0tc:86,Q0tc:15,bc:300,lc:350,mnn:6.8,soils:[{sh:20,h:2.7,name:'Á sét-d.nhão'},{sh:37,h:3.4,name:'Á cát-d.cứng'},{sh:104,h:0,name:'C.thô-ch.vừa'}]},
  143:{N0tt:452,M0tt:54,Q0tt:9,N0tc:393,M0tc:47,Q0tc:8,bc:220,lc:250,mnn:4.1,soils:[{sh:11,h:1.1,name:'Sét-nhão'},{sh:42,h:3.9,name:'Á sét-d.cứng'},{sh:103,h:0,name:'C.thô-ch.vừa'}]},
  144:{N0tt:671,M0tt:74,Q0tt:18,N0tc:583,M0tc:64,Q0tc:16,bc:300,lc:350,mnn:5.8,soils:[{sh:53,h:4.8,name:'Á sét-n.cứng'},{sh:34,h:2.5,name:'Sét-d.mềm'},{sh:94,h:0,name:'C.vừa-ch.vừa'}]},
  145:{N0tt:513,M0tt:67,Q0tt:11,N0tc:446,M0tc:58,Q0tc:10,bc:250,lc:300,mnn:4.4,soils:[{sh:12,h:1.4,name:'Sét-nhão'},{sh:38,h:3.6,name:'Á cát-d.cứng'},{sh:99,h:0,name:'C.vừa-chặt'}]},
  146:{N0tt:595,M0tt:77,Q0tt:13,N0tc:517,M0tc:67,Q0tc:11,bc:250,lc:350,mnn:5.4,soils:[{sh:30,h:1.4,name:'Á sét-d.mềm'},{sh:60,h:4.1,name:'Sét-n.cứng'},{sh:98,h:0,name:'C.vừa-chặt'}]},
  147:{N0tt:650,M0tt:85,Q0tt:17,N0tc:565,M0tc:74,Q0tc:15,bc:300,lc:350,mnn:5.6,soils:[{sh:27,h:4.1,name:'Á cát-d.mềm'},{sh:57,h:3.7,name:'Sét-n.cứng'},{sh:101,h:0,name:'C.thô-ch.vừa'}]},
  148:{N0tt:585,M0tt:76,Q0tt:15,N0tc:509,M0tc:66,Q0tc:13,bc:250,lc:350,mnn:7.1,soils:[{sh:9,h:1.6,name:'Sét-nhão'},{sh:30,h:2.5,name:'Á sét-d.mềm'},{sh:104,h:0,name:'C.thô-ch.vừa'}]},
  149:{N0tt:748,M0tt:101,Q0tt:21,N0tc:650,M0tc:88,Q0tc:18,bc:300,lc:400,mnn:8,soils:[{sh:36,h:3.9,name:'Sét-d.mềm'},{sh:37,h:3.8,name:'Á cát-d.cứng'},{sh:99,h:0,name:'C.vừa-chặt'}]},
  150:{N0tt:623,M0tt:84,Q0tt:15,N0tc:542,M0tc:73,Q0tc:13,bc:250,lc:350,mnn:5.2,soils:[{sh:6,h:1.7,name:'Á sét-nhão'},{sh:78,h:3.2,name:'C.bụi-ch.vừa'},{sh:49,h:0,name:'Á cát-n.cứng'}]},
  151:{N0tt:688,M0tt:89,Q0tt:16,N0tc:598,M0tc:77,Q0tc:14,bc:300,lc:350,mnn:6.1,soils:[{sh:27,h:2.3,name:'Á cát-d.mềm'},{sh:53,h:3.5,name:'Á sét-n.cứng'},{sh:103,h:0,name:'C.thô-ch.vừa'}]},
  152:{N0tt:428,M0tt:47,Q0tt:12,N0tc:372,M0tc:41,Q0tc:10,bc:220,lc:250,mnn:5.3,soils:[{sh:42,h:4,name:'Á sét-d.cứng'},{sh:35,h:2.4,name:'Sét-d.mềm'},{sh:95,h:0,name:'C.vừa-ch.vừa'}]},
  153:{N0tt:408,M0tt:51,Q0tt:8,N0tc:355,M0tc:44,Q0tc:7,bc:220,lc:250,mnn:5.5,soils:[{sh:47,h:4.5,name:'Sét-d.cứng'},{sh:96,h:3.6,name:'C.vừa-ch.vừa'},{sh:104,h:0,name:'C.thô-ch.vừa'}]},
  154:{N0tt:824,M0tt:107,Q0tt:19,N0tc:717,M0tc:93,Q0tc:17,bc:300,lc:400,mnn:5.3,soils:[{sh:31,h:2.3,name:'Á sét-d.mềm'},{sh:49,h:3.9,name:'Á cát-n.cứng'},{sh:102,h:0,name:'C.thô-ch.vừa'}]},
  155:{N0tt:772,M0tt:96,Q0tt:20,N0tc:671,M0tc:83,Q0tc:17,bc:300,lc:400,mnn:6.5,soils:[{sh:28,h:3.8,name:'Á cát-d.mềm'},{sh:46,h:3.8,name:'Sét-d.cứng'},{sh:97,h:0,name:'C.vừa-chặt'}]},
  156:{N0tt:715,M0tt:89,Q0tt:16,N0tc:622,M0tc:77,Q0tc:14,bc:300,lc:350,mnn:6.7,soils:[{sh:29,h:2.5,name:'Á sét-d.mềm'},{sh:88,h:3,name:'C.nhỏ-ch.vừa'},{sh:61,h:0,name:'Á cát-cứng'}]},
  157:{N0tt:570,M0tt:62,Q0tt:20,N0tc:496,M0tc:54,Q0tc:17,bc:250,lc:350,mnn:6,soils:[{sh:33,h:1.8,name:'Sét-d.mềm'},{sh:48,h:2.6,name:'Sét-d.cứng'},{sh:88,h:0,name:'C.nhỏ-ch.vừa'}]},
  158:{N0tt:627,M0tt:85,Q0tt:17,N0tc:545,M0tc:74,Q0tc:15,bc:250,lc:350,mnn:6.2,soils:[{sh:25,h:3.7,name:'Á cát-d.mềm'},{sh:96,h:3.1,name:'C.vừa-ch.vừa'},{sh:62,h:0,name:'Á cát-cứng'}]},
  159:{N0tt:802,M0tt:96,Q0tt:17,N0tc:697,M0tc:83,Q0tc:15,bc:300,lc:400,mnn:6.5,soils:[{sh:33,h:2.8,name:'Sét-d.mềm'},{sh:93,h:3.5,name:'C.vừa-ch.vừa'},{sh:68,h:0,name:'Á sét-cứng'}]},
  160:{N0tt:648,M0tt:91,Q0tt:17,N0tc:563,M0tc:79,Q0tc:15,bc:300,lc:350,mnn:5,soils:[{sh:16,h:1.2,name:'Á cát-d.nhão'},{sh:29,h:2.7,name:'Á sét-d.mềm'},{sh:93,h:0,name:'C.vừa-ch.vừa'}]},
  161:{N0tt:629,M0tt:79,Q0tt:13,N0tc:547,M0tc:69,Q0tc:11,bc:250,lc:350,mnn:4.4,soils:[{sh:27,h:1.1,name:'Á cát-d.mềm'},{sh:55,h:4.3,name:'Á sét-n.cứng'},{sh:97,h:0,name:'C.vừa-chặt'}]},
  162:{N0tt:724,M0tt:94,Q0tt:16,N0tc:630,M0tc:82,Q0tc:14,bc:300,lc:400,mnn:6.7,soils:[{sh:13,h:2.8,name:'Á cát-d.nhão'},{sh:85,h:3.6,name:'C.nhỏ-ch.vừa'},{sh:52,h:0,name:'Á cát-n.cứng'}]},
  163:{N0tt:697,M0tt:91,Q0tt:15,N0tc:606,M0tc:79,Q0tc:13,bc:300,lc:350,mnn:5.2,soils:[{sh:21,h:2.4,name:'Sét-d.nhão'},{sh:87,h:3,name:'C.nhỏ-ch.vừa'},{sh:58,h:0,name:'Sét-n.cứng'}]},
  164:{N0tt:468,M0tt:63,Q0tt:13,N0tc:407,M0tc:55,Q0tc:11,bc:220,lc:250,mnn:6.8,soils:[{sh:14,h:3.9,name:'Á cát-d.nhão'},{sh:60,h:3.9,name:'Sét-n.cứng'},{sh:105,h:0,name:'C.thô-chặt'}]},
  165:{N0tt:605,M0tt:85,Q0tt:14,N0tc:526,M0tc:74,Q0tc:12,bc:250,lc:350,mnn:5.2,soils:[{sh:34,h:1.3,name:'Sét-d.mềm'},{sh:56,h:3.2,name:'Á sét-n.cứng'},{sh:99,h:0,name:'C.vừa-chặt'}]},
  166:{N0tt:649,M0tt:84,Q0tt:16,N0tc:564,M0tc:73,Q0tc:14,bc:300,lc:350,mnn:6.1,soils:[{sh:18,h:1.4,name:'Á sét-d.nhão'},{sh:35,h:2.8,name:'Sét-d.mềm'},{sh:101,h:0,name:'C.thô-ch.vừa'}]},
  167:{N0tt:647,M0tt:78,Q0tt:19,N0tc:563,M0tc:68,Q0tc:17,bc:300,lc:350,mnn:5.8,soils:[{sh:50,h:3.4,name:'Á cát-n.cứng'},{sh:21,h:2.5,name:'Sét-d.nhão'},{sh:104,h:0,name:'C.thô-ch.vừa'}]},
  168:{N0tt:503,M0tt:68,Q0tt:12,N0tc:437,M0tc:59,Q0tc:10,bc:250,lc:300,mnn:5.4,soils:[{sh:38,h:3.7,name:'Á cát-d.cứng'},{sh:85,h:2.4,name:'C.nhỏ-ch.vừa'},{sh:71,h:0,name:'Sét-cứng'}]},
  169:{N0tt:745,M0tt:104,Q0tt:18,N0tc:648,M0tc:90,Q0tc:16,bc:300,lc:400,mnn:6,soils:[{sh:85,h:4.2,name:'C.nhỏ-ch.vừa'},{sh:34,h:2.7,name:'Sét-d.mềm'},{sh:51,h:0,name:'Á cát-n.cứng'}]},
  170:{N0tt:672,M0tt:87,Q0tt:17,N0tc:584,M0tc:76,Q0tc:15,bc:300,lc:350,mnn:6.4,soils:[{sh:22,h:1.3,name:'Sét-d.nhão'},{sh:31,h:2.4,name:'Á sét-d.mềm'},{sh:105,h:0,name:'C.thô-chặt'}]},
  171:{N0tt:676,M0tt:91,Q0tt:17,N0tc:588,M0tc:79,Q0tc:15,bc:300,lc:350,mnn:5.2,soils:[{sh:4,h:2.8,name:'Á cát-nhão'},{sh:88,h:2.9,name:'C.nhỏ-ch.vừa'},{sh:65,h:0,name:'Á sét-cứng'}]},
  172:{N0tt:682,M0tt:95,Q0tt:19,N0tc:593,M0tc:83,Q0tc:17,bc:300,lc:350,mnn:5.8,soils:[{sh:36,h:3.5,name:'Sét-d.mềm'},{sh:52,h:3.9,name:'Á cát-n.cứng'},{sh:107,h:0,name:'C.thô-chặt'}]},
  173:{N0tt:570,M0tt:83,Q0tt:16,N0tc:496,M0tc:72,Q0tc:14,bc:250,lc:350,mnn:6.9,soils:[{sh:2,h:1.6,name:'Á cát-nhão'},{sh:29,h:2.3,name:'Á sét-d.mềm'},{sh:105,h:0,name:'C.thô-chặt'}]},
  174:{N0tt:573,M0tt:74,Q0tt:12,N0tc:498,M0tc:64,Q0tc:10,bc:250,lc:350,mnn:4.6,soils:[{sh:18,h:1,name:'Á sét-d.nhão'},{sh:58,h:3.9,name:'Sét-n.cứng'},{sh:104,h:0,name:'C.thô-ch.vừa'}]},
  175:{N0tt:576,M0tt:75,Q0tt:14,N0tc:501,M0tc:65,Q0tc:12,bc:250,lc:350,mnn:6.6,soils:[{sh:8,h:1.7,name:'Á sét-nhão'},{sh:28,h:2.4,name:'Á cát-d.mềm'},{sh:105,h:0,name:'C.thô-chặt'}]},
  176:{N0tt:801,M0tt:112,Q0tt:18,N0tc:697,M0tc:97,Q0tc:16,bc:300,lc:400,mnn:4.9,soils:[{sh:25,h:1.8,name:'Á cát-d.mềm'},{sh:94,h:2.6,name:'C.vừa-ch.vừa'},{sh:70,h:0,name:'Sét-cứng'}]},
  177:{N0tt:549,M0tt:77,Q0tt:15,N0tc:477,M0tc:67,Q0tc:13,bc:250,lc:300,mnn:6.2,soils:[{sh:6,h:1.4,name:'Á sét-nhão'},{sh:35,h:2.4,name:'Sét-d.mềm'},{sh:99,h:0,name:'C.vừa-chặt'}]},
  178:{N0tt:635,M0tt:95,Q0tt:18,N0tc:552,M0tc:83,Q0tc:16,bc:250,lc:350,mnn:6,soils:[{sh:12,h:1.8,name:'Sét-nhão'},{sh:32,h:2.3,name:'Á sét-d.mềm'},{sh:99,h:0,name:'C.vừa-chặt'}]},
  179:{N0tt:552,M0tt:77,Q0tt:15,N0tc:480,M0tc:67,Q0tc:13,bc:250,lc:300,mnn:6.2,soils:[{sh:16,h:3.7,name:'Á cát-d.nhão'},{sh:54,h:3.5,name:'Á sét-n.cứng'},{sh:103,h:0,name:'C.thô-ch.vừa'}]},
  180:{N0tt:708,M0tt:106,Q0tt:19,N0tc:616,M0tc:92,Q0tc:17,bc:300,lc:350,mnn:4.6,soils:[{sh:86,h:2.8,name:'C.nhỏ-ch.vừa'},{sh:58,h:4,name:'Sét-n.cứng'},{sh:50,h:0,name:'Á cát-n.cứng'}]},
  181:{N0tt:636,M0tt:70,Q0tt:17,N0tc:553,M0tc:61,Q0tc:15,bc:250,lc:350,mnn:5.7,soils:[{sh:59,h:4.2,name:'Sét-n.cứng'},{sh:26,h:2.7,name:'Á cát-d.mềm'},{sh:101,h:0,name:'C.thô-ch.vừa'}]},
  182:{N0tt:537,M0tt:64,Q0tt:13,N0tc:467,M0tc:56,Q0tc:11,bc:250,lc:300,mnn:7.1,soils:[{sh:16,h:4,name:'Á cát-d.nhão'},{sh:77,h:3.1,name:'C.bụi-ch.vừa'},{sh:71,h:0,name:'Sét-cứng'}]},
  183:{N0tt:429,M0tt:49,Q0tt:9,N0tc:373,M0tc:43,Q0tc:8,bc:220,lc:250,mnn:5,soils:[{sh:46,h:4.3,name:'Sét-d.cứng'},{sh:87,h:3.3,name:'C.nhỏ-ch.vừa'},{sh:95,h:0,name:'C.vừa-ch.vừa'}]},
  184:{N0tt:782,M0tt:106,Q0tt:18,N0tc:680,M0tc:92,Q0tc:16,bc:300,lc:400,mnn:7,soils:[{sh:18,h:2.3,name:'Á sét-d.nhão'},{sh:78,h:2.6,name:'C.bụi-ch.vừa'},{sh:53,h:0,name:'Á sét-n.cứng'}]},
  185:{N0tt:756,M0tt:102,Q0tt:21,N0tc:657,M0tc:89,Q0tc:18,bc:300,lc:400,mnn:6.2,soils:[{sh:27,h:4,name:'Á cát-d.mềm'},{sh:78,h:3,name:'C.bụi-ch.vừa'},{sh:65,h:0,name:'Á sét-cứng'}]},
  186:{N0tt:728,M0tt:91,Q0tt:17,N0tc:633,M0tc:79,Q0tc:15,bc:300,lc:400,mnn:6.4,soils:[{sh:3,h:2.6,name:'Á cát-nhão'},{sh:45,h:3.2,name:'Sét-d.cứng'},{sh:103,h:0,name:'C.thô-ch.vừa'}]},
  187:{N0tt:572,M0tt:74,Q0tt:18,N0tc:497,M0tc:64,Q0tc:16,bc:250,lc:350,mnn:6,soils:[{sh:56,h:4.7,name:'Á sét-n.cứng'},{sh:13,h:2.2,name:'Á cát-d.nhão'},{sh:100,h:0,name:'C.vừa-chặt'}]},
  188:{N0tt:698,M0tt:87,Q0tt:18,N0tc:607,M0tc:76,Q0tc:16,bc:300,lc:350,mnn:5.6,soils:[{sh:28,h:3.6,name:'Á cát-d.mềm'},{sh:53,h:3.4,name:'Á sét-n.cứng'},{sh:105,h:0,name:'C.thô-chặt'}]},
  189:{N0tt:495,M0tt:64,Q0tt:11,N0tc:430,M0tc:56,Q0tc:10,bc:250,lc:300,mnn:4.5,soils:[{sh:41,h:3.2,name:'Á sét-d.cứng'},{sh:57,h:2.1,name:'Sét-n.cứng'},{sh:93,h:0,name:'C.vừa-ch.vừa'}]},
  190:{N0tt:642,M0tt:87,Q0tt:17,N0tc:558,M0tc:76,Q0tc:15,bc:300,lc:350,mnn:6.3,soils:[{sh:4,h:1.3,name:'Á cát-nhão'},{sh:36,h:2.6,name:'Sét-d.mềm'},{sh:94,h:0,name:'C.vừa-ch.vừa'}]},
  191:{N0tt:789,M0tt:107,Q0tt:19,N0tc:686,M0tc:93,Q0tc:17,bc:300,lc:400,mnn:5.5,soils:[{sh:32,h:2.9,name:'Á sét-d.mềm'},{sh:39,h:3.6,name:'Á cát-d.cứng'},{sh:98,h:0,name:'C.vừa-chặt'}]},
  192:{N0tt:784,M0tt:98,Q0tt:20,N0tc:682,M0tc:85,Q0tc:17,bc:300,lc:400,mnn:6.7,soils:[{sh:32,h:3.8,name:'Á sét-d.mềm'},{sh:38,h:3.8,name:'Á cát-d.cứng'},{sh:98,h:0,name:'C.vừa-chặt'}]},
  193:{N0tt:668,M0tt:94,Q0tt:16,N0tc:581,M0tc:82,Q0tc:14,bc:300,lc:350,mnn:5.5,soils:[{sh:16,h:2.5,name:'Á cát-d.nhão'},{sh:41,h:3.2,name:'Á sét-d.cứng'},{sh:96,h:0,name:'C.vừa-ch.vừa'}]},
  194:{N0tt:436,M0tt:52,Q0tt:9,N0tc:379,M0tc:45,Q0tc:8,bc:220,lc:250,mnn:4.2,soils:[{sh:42,h:2.9,name:'Á sét-d.cứng'},{sh:93,h:3.6,name:'C.vừa-ch.vừa'},{sh:63,h:0,name:'Á cát-cứng'}]},
  195:{N0tt:812,M0tt:110,Q0tt:20,N0tc:706,M0tc:96,Q0tc:17,bc:300,lc:400,mnn:5.8,soils:[{sh:7,h:2.5,name:'Á sét-nhão'},{sh:51,h:3.7,name:'Á cát-n.cứng'},{sh:104,h:0,name:'C.thô-ch.vừa'}]},
  196:{N0tt:462,M0tt:55,Q0tt:14,N0tc:402,M0tc:48,Q0tc:12,bc:220,lc:250,mnn:5.5,soils:[{sh:43,h:4.2,name:'Á sét-d.cứng'},{sh:26,h:2.3,name:'Á cát-d.mềm'},{sh:106,h:0,name:'C.thô-chặt'}]},
  197:{N0tt:642,M0tt:87,Q0tt:18,N0tc:558,M0tc:76,Q0tc:16,bc:300,lc:350,mnn:6.1,soils:[{sh:29,h:3.5,name:'Á sét-d.mềm'},{sh:58,h:4.1,name:'Sét-n.cứng'},{sh:102,h:0,name:'C.thô-ch.vừa'}]},
  198:{N0tt:607,M0tt:79,Q0tt:16,N0tc:528,M0tc:69,Q0tc:14,bc:250,lc:350,mnn:6.6,soils:[{sh:14,h:3.6,name:'Á cát-d.nhão'},{sh:59,h:3.3,name:'Sét-n.cứng'},{sh:97,h:0,name:'C.vừa-chặt'}]},
  199:{N0tt:642,M0tt:80,Q0tt:16,N0tc:558,M0tc:70,Q0tc:14,bc:300,lc:350,mnn:7,soils:[{sh:30,h:3.5,name:'Á sét-d.mềm'},{sh:95,h:2.3,name:'C.vừa-ch.vừa'},{sh:70,h:0,name:'Sét-cứng'}]},
  200:{N0tt:504,M0tt:63,Q0tt:10,N0tc:438,M0tc:55,Q0tc:9,bc:250,lc:300,mnn:5,soils:[{sh:36,h:1.9,name:'Sét-d.mềm'},{sh:39,h:4.3,name:'Á cát-d.cứng'},{sh:102,h:0,name:'C.thô-ch.vừa'}]},
  201:{N0tt:633,M0tt:85,Q0tt:16,N0tc:550,M0tc:74,Q0tc:14,bc:250,lc:350,mnn:7.1,soils:[{sh:23,h:1.2,name:'Sét-d.nhão'},{sh:28,h:2.5,name:'Á cát-d.mềm'},{sh:108,h:0,name:'C.thô-chặt'}]},
  202:{N0tt:607,M0tt:79,Q0tt:15,N0tc:528,M0tc:69,Q0tc:13,bc:250,lc:350,mnn:7,soils:[{sh:11,h:1.5,name:'Sét-nhão'},{sh:31,h:2.8,name:'Á sét-d.mềm'},{sh:101,h:0,name:'C.thô-ch.vừa'}]},
  203:{N0tt:668,M0tt:87,Q0tt:15,N0tc:581,M0tc:76,Q0tc:13,bc:300,lc:350,mnn:4,soils:[{sh:2,h:1.7,name:'Á cát-nhão'},{sh:77,h:3.5,name:'C.bụi-ch.vừa'},{sh:53,h:0,name:'Á sét-n.cứng'}]},
  204:{N0tt:698,M0tt:105,Q0tt:21,N0tc:607,M0tc:91,Q0tc:18,bc:300,lc:350,mnn:5.8,soils:[{sh:33,h:3.8,name:'Sét-d.mềm'},{sh:88,h:3.5,name:'C.nhỏ-ch.vừa'},{sh:56,h:0,name:'Á sét-n.cứng'}]},
  205:{N0tt:812,M0tt:114,Q0tt:19,N0tc:706,M0tc:99,Q0tc:17,bc:300,lc:400,mnn:5.7,soils:[{sh:24,h:2.5,name:'Sét-d.nhão'},{sh:38,h:3.7,name:'Á cát-d.cứng'},{sh:97,h:0,name:'C.vừa-chặt'}]},
  206:{N0tt:599,M0tt:78,Q0tt:13,N0tc:521,M0tc:68,Q0tc:11,bc:250,lc:350,mnn:4.8,soils:[{sh:14,h:1.6,name:'Á cát-d.nhão'},{sh:57,h:3.4,name:'Sét-n.cứng'},{sh:101,h:0,name:'C.thô-ch.vừa'}]},
  207:{N0tt:728,M0tt:84,Q0tt:15,N0tc:633,M0tc:73,Q0tc:13,bc:300,lc:400,mnn:6,soils:[{sh:36,h:2.6,name:'Sét-d.mềm'},{sh:43,h:3.7,name:'Á sét-d.cứng'},{sh:107,h:0,name:'C.thô-chặt'}]},
  208:{N0tt:704,M0tt:92,Q0tt:16,N0tc:612,M0tc:80,Q0tc:14,bc:300,lc:350,mnn:5.7,soils:[{sh:12,h:2.5,name:'Sét-nhão'},{sh:39,h:3.2,name:'Á cát-d.cứng'},{sh:103,h:0,name:'C.thô-ch.vừa'}]},
  209:{N0tt:501,M0tt:60,Q0tt:15,N0tc:436,M0tc:52,Q0tc:13,bc:250,lc:300,mnn:5.3,soils:[{sh:38,h:3.4,name:'Á cát-d.cứng'},{sh:33,h:2.7,name:'Sét-d.mềm'},{sh:101,h:0,name:'C.thô-ch.vừa'}]},
  210:{N0tt:647,M0tt:84,Q0tt:17,N0tc:563,M0tc:73,Q0tc:15,bc:300,lc:350,mnn:6.8,soils:[{sh:35,h:3.7,name:'Sét-d.mềm'},{sh:37,h:3.6,name:'Á cát-d.cứng'},{sh:100,h:0,name:'C.vừa-chặt'}]}
};

// ═══ DB_P2: tải trọng MÓNG BĂNG theo đề (T/m dài, tính toán; seedP2 đổi sang kN/m) = [N0tt, M0tt, Q0tt, bt(cm)] — nguồn: MN_FILE TINH.xlsm, sheet 'Đề MN' ═══
var DB_P2={
  1:[35.9,2.87,1.44,25],
  2:[37.3,3.36,1.46,25],
  3:[34.5,4.14,1.38,25],
  4:[39.5,3.56,1.55,25],
  5:[23.8,2.02,1.06,20],
  6:[21.4,2.03,1.13,20],
  7:[24.1,2.65,1.33,20],
  8:[19.1,2.1,0.96,20],
  9:[23.1,2.08,0.69,20],
  10:[25.1,2.13,1.07,22],
  11:[32,3.52,1.47,25],
  12:[18.1,1.9,0.95,20],
  13:[33.5,2.85,1.29,25],
  14:[30.1,3.16,1.32,25],
  15:[22.8,1.71,0.68,20],
  16:[37.5,3.75,1.34,25],
  17:[35.6,2.67,1.34,25],
  18:[34.6,4.15,1.38,25],
  19:[21.5,2.04,1.13,20],
  20:[36.7,3.3,1.38,25],
  21:[20.3,1.83,0.79,20],
  22:[21.4,1.71,0.49,20],
  23:[29.8,2.53,1.27,22],
  24:[32.3,2.91,0.97,25],
  25:[20.7,2.17,0.87,20],
  26:[26.4,3.3,1.18,22],
  27:[29.2,2.48,0.8,22],
  28:[36.4,3.46,1.44,25],
  29:[22.1,2.54,1.27,20],
  30:[20.2,2.12,1.06,20],
  31:[33.8,4.06,2.03,25],
  32:[22.1,1.88,0.94,20],
  33:[23.2,1.97,0.9,20],
  34:[22.3,2.56,0.92,20],
  35:[25.8,2.06,0.69,22],
  36:[31.8,3.18,1.38,25],
  37:[20.4,1.53,0.61,20],
  38:[35.5,3.2,1.33,25],
  39:[20.6,1.85,0.88,20],
  40:[28.1,3.51,1.17,22],
  41:[37.5,3,1.5,25],
  42:[30.4,3.04,1.52,25],
  43:[39.2,4.7,1.74,25],
  44:[27.8,2.78,0.9,22],
  45:[18.6,1.86,1.03,20],
  46:[36.7,3.12,1.36,25],
  47:[21,2.1,1.05,20],
  48:[31.9,3.83,1.32,25],
  49:[20.9,2.19,0.88,20],
  50:[24.2,2.42,1.21,20],
  51:[27.6,2.21,1.23,22],
  52:[23.5,2.12,0.68,20],
  53:[39.2,2.74,1.37,25],
  54:[33.7,3.88,1.69,25],
  55:[22.2,2,0.95,20],
  56:[30.2,2.72,1.24,25],
  57:[23.4,2.11,0.7,20],
  58:[19.7,2.17,1.08,20],
  59:[19.8,2.18,0.99,20],
  60:[24.8,2.11,0.96,20],
  61:[20.4,1.94,0.55,20],
  62:[19.8,2.28,1.04,20],
  63:[41.2,3.91,1.7,25],
  64:[32.2,4.03,1.49,25],
  65:[18.8,1.88,0.94,20],
  66:[19.9,2.39,0.96,20],
  67:[19.8,2.28,1.04,20],
  68:[19.3,1.64,0.78,20],
  69:[22.4,1.9,0.87,20],
  70:[21.9,2.19,1.1,20],
  71:[19.8,2.08,1.04,20],
  72:[36.6,3.29,1.65,25],
  73:[20.5,2.36,0.94,20],
  74:[39.4,3.94,1.97,25],
  75:[26.5,2.12,1.18,22],
  76:[18,1.98,1.1,20],
  77:[22,1.87,0.53,20],
  78:[41.2,3.3,1.37,25],
  79:[19.7,1.87,0.94,20],
  80:[22.8,2.17,0.72,20],
  81:[37.5,3.75,1.63,25],
  82:[38.7,3.48,1.58,25],
  83:[36.5,4.2,1.83,25],
  84:[25.9,2.2,1.16,22],
  85:[33.5,3.02,1.31,25],
  86:[20.9,1.99,0.9,20],
  87:[37.4,4.49,2.24,25],
  88:[26.2,3.01,0.97,22],
  89:[19.1,18.15,10.08,20],
  90:[23.5,1.88,0.54,20],
  91:[18.7,1.68,0.77,20],
  92:[41.4,3.52,1.53,25],
  93:[35.3,3.35,1.68,25],
  94:[33.4,3.01,1.37,25],
  95:[22,1.76,0.84,20],
  96:[31.7,3.11,1.29,25],
  97:[19.7,2.07,1.03,20],
  98:[22.9,2.4,1.2,20],
  99:[33.9,3.05,1.53,25],
  100:[19.7,1.87,1.04,20],
  101:[21.6,1.84,0.73,20],
  102:[23.4,1.87,1.04,20],
  103:[34.6,3.46,1.33,25],
  104:[27.4,2.88,1.2,22],
  105:[20.2,1.62,0.73,20],
  106:[21.3,1.92,0.91,20],
  107:[19.2,1.77,0.8,20],
  108:[28.2,3.24,1.62,22],
  109:[33.2,3.82,1.91,25],
  110:[20.8,1.66,0.83,20],
  111:[34,3.23,1.62,25],
  112:[28.7,2.44,1.28,22],
  113:[20.4,1.84,0.87,20],
  114:[32.1,3.21,1.61,25],
  115:[18.2,1.73,0.86,20],
  116:[36.5,3.47,1.58,25],
  117:[30.6,2.91,1.26,25],
  118:[22.1,1.66,0.66,20],
  119:[21.7,1.78,0.51,20],
  120:[22.7,2.38,1.32,20],
  121:[19.6,2.06,1.03,20],
  122:[39.9,4.39,1.91,25],
  123:[36,3.24,1.62,25],
  124:[19.2,1.92,0.96,20],
  125:[33.6,3.86,1.38,25],
  126:[36.6,3.66,1.59,25],
  127:[29.9,2.99,1,22],
  128:[36.8,4.23,1.84,25],
  129:[38.1,3.43,1.71,25],
  130:[40.6,3.86,1.68,25],
  131:[27.6,2.62,1.31,22],
  132:[27.3,2.18,1.15,22],
  133:[22.8,2.62,1.46,20],
  134:[26.1,2.61,1.31,22],
  135:[28.9,2.75,1.37,22],
  136:[21.2,1.91,0.83,20],
  137:[38.1,3.81,1.66,25],
  138:[26.4,3.09,1.63,22],
  139:[34.3,3.94,1.97,25],
  140:[23.6,2.01,1,20],
  141:[23.6,2.24,1.25,20],
  142:[37.6,3.57,1.79,25],
  143:[22.4,2.13,0.9,20],
  144:[30.5,3.05,0.98,25],
  145:[21.8,2.07,1.1,20],
  146:[23.2,2.09,1.04,20],
  147:[30.6,2.75,1.38,25],
  148:[19.1,1.76,0.8,20],
  149:[23.2,1.86,1.03,20],
  150:[34.5,3.11,1.41,25],
  151:[34.5,3.45,1.44,25],
  152:[21,1.68,0.67,20],
  153:[20.8,1.87,0.75,20],
  154:[32.9,3.13,1.3,25],
  155:[23.3,2.91,1.46,20],
  156:[38.3,3.26,1.36,25],
  157:[15,1,1.8,20],
  158:[23.4,2.46,1.23,20],
  159:[37.9,3.79,1.72,25],
  160:[20.8,2,1.11,20],
  161:[29.3,2.34,1.17,22],
  162:[36.7,3.49,1.74,25],
  163:[38.7,3.41,1.7,25],
  164:[17.1,1.88,1.05,20],
  165:[25.4,2.16,1.08,22],
  166:[21.8,2.62,1.45,20],
  167:[21.2,1.91,0.55,20],
  168:[19.8,1.68,0.94,20],
  169:[40.1,4.21,1.62,25],
  170:[19.6,2.06,1.14,20],
  171:[35.4,3.19,1.39,25],
  172:[23.2,2.78,1.55,20],
  173:[20.5,1.95,0.89,20],
  174:[20.1,2.31,1.05,20],
  175:[20.4,1.94,0.88,20],
  176:[40.2,4.02,2.01,25],
  177:[21.6,1.94,0.88,20],
  178:[19.7,1.81,0.82,20],
  179:[17.5,2.28,1.26,20],
  180:[33.8,3.21,1.61,25],
  181:[23.3,1.98,0.99,20],
  182:[18.7,2.06,1.14,20],
  183:[19.1,1.91,0.64,20],
  184:[35.2,2.99,1.5,25],
  185:[27.5,2.48,1.24,22],
  186:[36.8,4.42,1.92,25],
  187:[24.3,1.94,0.63,20],
  188:[27.4,2.47,1.23,22],
  189:[23.6,2.01,0.96,20],
  190:[19.9,1.79,0.81,20],
  191:[36.8,3.24,1.35,25],
  192:[20.1,2.31,1.22,20],
  193:[36.2,3.98,1.99,25],
  194:[21.2,1.7,0.81,20],
  195:[34.8,3.31,1.44,25],
  196:[23.8,2.02,0.81,20],
  197:[28.6,2.29,1.2,22],
  198:[17.3,1.73,0.96,20],
  199:[20.1,2.21,1.11,20],
  200:[23.8,2.02,1.01,20],
  201:[20.3,2.13,1.07,20],
  202:[18.9,1.74,0.79,20],
  203:[31.4,2.98,1.36,25],
  204:[28.7,2.3,1.28,22],
  205:[34.1,3.07,1.53,25],
  206:[22.3,2.56,1.17,20],
  207:[27.8,2.78,1.26,22],
  208:[34.2,3.25,1.41,25],
  209:[21.6,2.16,0.86,20],
  210:[23.5,2.35,1.18,20],
};

// ═══ DB_P3: MÓNG CỌC theo đề: tải kN (tính toán, = T×10), cột bc×lc (mm), 4 lớp đất [số hiệu, dày m, tên] (lớp 4 dày vô hạn = 0) — nguồn: sheet 'Đề MC' ═══
var DB_P3={
  1:{N0tt:2695,M0tt:320.7,Q0tt:60.5,bc:400,lc:600,s:[[81,4.2,'C.nhỏ-rời'],[29,6.4,'Á sét-d.mềm'],[48,4.3,'Sét-d.cứng'],[102,0,'C.thô-ch.vừa']]},
  2:{N0tt:1289,M0tt:149.5,Q0tt:30.5,bc:300,lc:450,s:[[28,6.5,'Á cát-d.mềm'],[87,3.5,'C.nhỏ-ch.vừa'],[59,5.5,'Sét-n.cứng'],[107,0,'C.thô-chặt']]},
  3:{N0tt:1815,M0tt:285,Q0tt:54.8,bc:400,lc:550,s:[[6,4.5,'Á sét-nhão'],[86,3,'C.nhỏ-ch.vừa'],[27,5.8,'Á cát-d.mềm'],[70,0,'Sét-cứng']]},
  4:{N0tt:1425,M0tt:206.6,Q0tt:38.3,bc:300,lc:450,s:[[73,4.7,'C.bụi-rời'],[15,5.7,'Á cát-d.nhão'],[96,6.5,'C.vừa-ch.vừa'],[67,0,'Á sét-cứng']]},
  5:{N0tt:2057,M0tt:318.8,Q0tt:63.8,bc:400,lc:550,s:[[9,4.5,'Sét-nhão'],[25,5.4,'Á cát-d.mềm'],[94,3.3,'C.vừa-ch.vừa'],[66,0,'Á sét-cứng']]},
  6:{N0tt:2083,M0tt:218.7,Q0tt:43.7,bc:400,lc:550,s:[[74,5.8,'C.bụi-rời'],[20,5.5,'Á sét-d.nhão'],[39,3.3,'Á cát-d.cứng'],[71,0,'Sét-cứng']]},
  7:{N0tt:1745,M0tt:235.6,Q0tt:49.1,bc:350,lc:500,s:[[84,5.4,'C.nhỏ-rời'],[40,3.2,'Á cát-d.cứng'],[93,6,'C.vừa-ch.vừa'],[71,0,'Sét-cứng']]},
  8:{N0tt:2172,M0tt:228.1,Q0tt:40,bc:400,lc:550,s:[[2,6.4,'Á cát-nhão'],[41,3.4,'Á sét-d.cứng'],[77,4.4,'C.bụi-ch.vừa'],[72,0,'Sét-cứng']]},
  9:{N0tt:1772,M0tt:239.2,Q0tt:44.3,bc:350,lc:500,s:[[20,6,'Á sét-d.nhão'],[36,6.2,'Sét-d.mềm'],[104,5.6,'C.thô-ch.vừa'],[62,0,'Á cát-cứng']]},
  10:{N0tt:3197,M0tt:428.4,Q0tt:72.6,bc:450,lc:700,s:[[23,5.8,'Sét-d.nhão'],[37,4.2,'Á cát-d.cứng'],[85,3.4,'C.nhỏ-ch.vừa'],[106,0,'C.thô-chặt']]},
  11:{N0tt:2096,M0tt:287.2,Q0tt:57.4,bc:400,lc:550,s:[[11,5.5,'Sét-nhão'],[29,4.8,'Á sét-d.mềm'],[93,2.8,'C.vừa-ch.vừa'],[62,0,'Á cát-cứng']]},
  12:{N0tt:2681,M0tt:327.1,Q0tt:61.7,bc:400,lc:600,s:[[83,3.9,'C.nhỏ-rời'],[35,5.6,'Sét-d.mềm'],[38,4.5,'Á cát-d.cứng'],[98,0,'C.vừa-chặt']]},
  13:{N0tt:1213,M0tt:127.4,Q0tt:23.2,bc:300,lc:450,s:[[25,5.8,'Á cát-d.mềm'],[88,6.6,'C.nhỏ-ch.vừa'],[41,4.1,'Á sét-d.cứng'],[69,0,'Sét-cứng']]},
  14:{N0tt:3821,M0tt:489.1,Q0tt:82.9,bc:450,lc:700,s:[[16,6.9,'Á cát-d.nhão'],[77,5.7,'C.bụi-ch.vừa'],[44,4,'Á sét-d.cứng'],[110,0,'C.sạn-chặt']]},
  15:{N0tt:3047,M0tt:487.5,Q0tt:88.6,bc:450,lc:700,s:[[11,4,'Sét-nhão'],[14,7.6,'Á cát-d.nhão'],[93,3.3,'C.vừa-ch.vừa'],[106,0,'C.thô-chặt']]},
  16:{N0tt:4215,M0tt:556.4,Q0tt:92.7,bc:450,lc:700,s:[[32,7.2,'Á sét-d.mềm'],[86,4.3,'C.nhỏ-ch.vừa'],[38,4.1,'Á cát-d.cứng'],[110,0,'C.sạn-chặt']]},
  17:{N0tt:1456,M0tt:203.8,Q0tt:38.5,bc:300,lc:450,s:[[13,6.4,'Á cát-d.nhão'],[77,4.5,'C.bụi-ch.vừa'],[56,6.6,'Á sét-n.cứng'],[99,0,'C.vừa-chặt']]},
  18:{N0tt:2523,M0tt:355.7,Q0tt:62.4,bc:400,lc:600,s:[[29,4.8,'Á sét-d.mềm'],[87,4,'C.nhỏ-ch.vừa'],[47,3.1,'Sét-d.cứng'],[64,0,'Á cát-cứng']]},
  19:{N0tt:1242,M0tt:161.5,Q0tt:29.9,bc:300,lc:450,s:[[83,4.5,'C.nhỏ-rời'],[13,6.4,'Á cát-d.nhão'],[80,7.2,'C.bụi-ch.vừa'],[71,0,'Sét-cứng']]},
  20:{N0tt:1278,M0tt:139.3,Q0tt:26.3,bc:300,lc:450,s:[[27,6.1,'Á cát-d.mềm'],[79,5.3,'C.bụi-ch.vừa'],[60,5.7,'Sét-n.cứng'],[67,0,'Á sét-cứng']]},
  21:{N0tt:2219,M0tt:326.2,Q0tt:57.2,bc:400,lc:550,s:[[6,5.8,'Á sét-nhão'],[37,4.7,'Á cát-d.cứng'],[85,3.9,'C.nhỏ-ch.vừa'],[71,0,'Sét-cứng']]},
  22:{N0tt:1387,M0tt:187.2,Q0tt:37.4,bc:300,lc:450,s:[[76,4.3,'C.bụi-rời'],[18,6.3,'Á sét-d.nhão'],[87,7.5,'C.nhỏ-ch.vừa'],[61,0,'Á cát-cứng']]},
  23:{N0tt:2713,M0tt:396.1,Q0tt:74.7,bc:400,lc:600,s:[[82,4.8,'C.nhỏ-rời'],[34,6.8,'Sét-d.mềm'],[40,4.8,'Á cát-d.cứng'],[101,0,'C.thô-ch.vừa']]},
  24:{N0tt:3910,M0tt:520,Q0tt:88.1,bc:450,lc:700,s:[[20,7.3,'Á sét-d.nhão'],[85,4.5,'C.nhỏ-ch.vừa'],[46,4.4,'Sét-d.cứng'],[109,0,'C.sạn-chặt']]},
  25:{N0tt:2556,M0tt:345.1,Q0tt:60.5,bc:400,lc:600,s:[[33,4.9,'Sét-d.mềm'],[79,4.8,'C.bụi-ch.vừa'],[43,4.5,'Á sét-d.cứng'],[63,0,'Á cát-cứng']]},
  26:{N0tt:2094,M0tt:301.5,Q0tt:60.3,bc:400,lc:550,s:[[10,6.4,'Sét-nhão'],[14,6.1,'Á cát-d.nhão'],[102,2.7,'C.thô-ch.vừa'],[65,0,'Á sét-cứng']]},
  27:{N0tt:3241,M0tt:385.7,Q0tt:65.4,bc:450,lc:700,s:[[27,5.9,'Á cát-d.mềm'],[30,5.1,'Á sét-d.mềm'],[45,4.1,'Sét-d.cứng'],[105,0,'C.thô-chặt']]},
  28:{N0tt:3326,M0tt:449,Q0tt:76.1,bc:450,lc:700,s:[[3,7.1,'Á cát-nhão'],[79,6,'C.bụi-ch.vừa'],[40,4.3,'Á cát-d.cứng'],[112,0,'C.sạn-chặt']]},
  29:{N0tt:1406,M0tt:196.8,Q0tt:39.4,bc:300,lc:450,s:[[81,4.1,'C.nhỏ-rời'],[21,4.8,'Sét-d.nhão'],[95,5.5,'C.vừa-ch.vừa'],[63,0,'Á cát-cứng']]},
  30:{N0tt:3063,M0tt:496.2,Q0tt:90.2,bc:450,lc:700,s:[[12,5.7,'Sét-nhão'],[20,5.8,'Á sét-d.nhão'],[39,3.4,'Á cát-d.cứng'],[105,0,'C.thô-chặt']]},
  31:{N0tt:2121,M0tt:328.8,Q0tt:65.8,bc:400,lc:550,s:[[81,4,'C.nhỏ-rời'],[16,6.5,'Á cát-d.nhão'],[44,3.7,'Á sét-d.cứng'],[70,0,'Sét-cứng']]},
  32:{N0tt:2054,M0tt:242.4,Q0tt:48.5,bc:400,lc:550,s:[[8,4.9,'Á sét-nhão'],[21,4.5,'Sét-d.nhão'],[85,3.7,'C.nhỏ-ch.vừa'],[63,0,'Á cát-cứng']]},
  33:{N0tt:1734,M0tt:260.1,Q0tt:52,bc:350,lc:500,s:[[28,5.2,'Á cát-d.mềm'],[31,5.6,'Á sét-d.mềm'],[101,5.3,'C.thô-ch.vừa'],[69,0,'Sét-cứng']]},
  34:{N0tt:2728,M0tt:368.3,Q0tt:69.5,bc:400,lc:600,s:[[84,4.5,'C.nhỏ-rời'],[27,5.3,'Á cát-d.mềm'],[42,3.9,'Á sét-d.cứng'],[97,0,'C.vừa-chặt']]},
  35:{N0tt:1284,M0tt:165.6,Q0tt:31.3,bc:300,lc:450,s:[[31,6.7,'Á sét-d.mềm'],[80,4.4,'C.bụi-ch.vừa'],[58,5.8,'Sét-n.cứng'],[108,0,'C.thô-chặt']]},
  36:{N0tt:1782,M0tt:276.2,Q0tt:57.5,bc:350,lc:500,s:[[14,6.4,'Á cát-d.nhão'],[77,4,'C.bụi-ch.vừa'],[32,4.4,'Á sét-d.mềm'],[71,0,'Sét-cứng']]},
  37:{N0tt:2251,M0tt:236.4,Q0tt:41.5,bc:400,lc:550,s:[[14,6.5,'Á cát-d.nhão'],[42,3.2,'Á sét-d.cứng'],[93,3.2,'C.vừa-ch.vừa'],[70,0,'Sét-cứng']]},
  38:{N0tt:1253,M0tt:162.9,Q0tt:32.6,bc:300,lc:450,s:[[84,5,'C.nhỏ-rời'],[17,5.5,'Á sét-d.nhão'],[79,7.6,'C.bụi-ch.vừa'],[63,0,'Á cát-cứng']]},
  39:{N0tt:2604,M0tt:406.2,Q0tt:71.3,bc:400,lc:600,s:[[75,5.2,'C.bụi-rời'],[88,3.8,'C.nhỏ-ch.vừa'],[48,4.1,'Sét-d.cứng'],[62,0,'Á cát-cứng']]},
  40:{N0tt:1501,M0tt:202.6,Q0tt:40.5,bc:350,lc:500,s:[[34,5.1,'Sét-d.mềm'],[32,4.3,'Á sét-d.mềm'],[85,7,'C.nhỏ-ch.vừa'],[106,0,'C.thô-chặt']]},
  41:{N0tt:1204,M0tt:158.9,Q0tt:32.4,bc:300,lc:450,s:[[20,6.4,'Á sét-d.nhão'],[86,3.8,'C.nhỏ-ch.vừa'],[57,6.3,'Sét-n.cứng'],[106,0,'C.thô-chặt']]},
  42:{N0tt:4323,M0tt:549,Q0tt:91.5,bc:450,lc:700,s:[[36,7.6,'Sét-d.mềm'],[43,4.5,'Á sét-d.cứng'],[88,4.6,'C.nhỏ-ch.vừa'],[109,0,'C.sạn-chặt']]},
  43:{N0tt:1663,M0tt:257.8,Q0tt:52.6,bc:350,lc:500,s:[[34,5.8,'Sét-d.mềm'],[88,3.9,'C.nhỏ-ch.vừa'],[49,6.1,'Á cát-n.cứng'],[68,0,'Á sét-cứng']]},
  44:{N0tt:2742,M0tt:372.9,Q0tt:67.8,bc:400,lc:600,s:[[1,6.3,'Á cát-nhão'],[75,4.3,'C.bụi-rời'],[41,3.8,'Á sét-d.cứng'],[108,0,'C.thô-chặt']]},
  45:{N0tt:1878,M0tt:262.9,Q0tt:50.6,bc:400,lc:550,s:[[5,5.5,'Á sét-nhão'],[77,4.2,'C.bụi-ch.vừa'],[33,5.1,'Sét-d.mềm'],[64,0,'Á cát-cứng']]},
  46:{N0tt:3334,M0tt:496.8,Q0tt:84.2,bc:450,lc:700,s:[[31,6.8,'Á sét-d.mềm'],[46,4.1,'Sét-d.cứng'],[78,4.9,'C.bụi-ch.vừa'],[108,0,'C.thô-chặt']]},
  47:{N0tt:1235,M0tt:142,Q0tt:27.3,bc:300,lc:450,s:[[26,6.5,'Á cát-d.mềm'],[87,6.8,'C.nhỏ-ch.vừa'],[33,4.8,'Sét-d.mềm'],[97,0,'C.vừa-chặt']]},
  48:{N0tt:3230,M0tt:468.4,Q0tt:83.6,bc:450,lc:700,s:[[74,6,'C.bụi-rời'],[26,5.4,'Á cát-d.mềm'],[44,4.2,'Á sét-d.cứng'],[112,0,'C.sạn-chặt']]},
  49:{N0tt:2148,M0tt:272.8,Q0tt:54.6,bc:400,lc:550,s:[[75,5.3,'C.bụi-rời'],[26,5.9,'Á cát-d.mềm'],[47,3.9,'Sét-d.cứng'],[68,0,'Á sét-cứng']]},
  50:{N0tt:3484,M0tt:439,Q0tt:74.4,bc:450,lc:700,s:[[4,8.4,'Á cát-nhão'],[87,4.6,'C.nhỏ-ch.vừa'],[48,4.5,'Sét-d.cứng'],[111,0,'C.sạn-chặt']]},
  51:{N0tt:2159,M0tt:345.4,Q0tt:69.1,bc:400,lc:550,s:[[82,3.8,'C.nhỏ-rời'],[32,5.2,'Á sét-d.mềm'],[40,4.5,'Á cát-d.cứng'],[69,0,'Sét-cứng']]},
  52:{N0tt:1265,M0tt:164.5,Q0tt:33.6,bc:300,lc:450,s:[[32,6.3,'Á sét-d.mềm'],[88,4.1,'C.nhỏ-ch.vừa'],[57,5.6,'Sét-n.cứng'],[63,0,'Á cát-cứng']]},
  53:{N0tt:1473,M0tt:198.9,Q0tt:36.8,bc:300,lc:450,s:[[15,3.7,'Á cát-d.nhão'],[33,5.9,'Sét-d.mềm'],[94,6.2,'C.vừa-ch.vừa'],[68,0,'Á sét-cứng']]},
  54:{N0tt:2638,M0tt:332.4,Q0tt:58.3,bc:400,lc:600,s:[[83,4.6,'C.nhỏ-rời'],[80,4.7,'C.bụi-ch.vừa'],[44,3.8,'Á sét-d.cứng'],[61,0,'Á cát-cứng']]},
  55:{N0tt:1805,M0tt:252.7,Q0tt:50.5,bc:400,lc:550,s:[[32,5.5,'Á sét-d.mềm'],[27,5.7,'Á cát-d.mềm'],[103,5.8,'C.thô-ch.vừa'],[70,0,'Sét-cứng']]},
  56:{N0tt:1763,M0tt:296.2,Q0tt:57,bc:350,lc:500,s:[[2,4.7,'Á cát-nhão'],[85,3.9,'C.nhỏ-ch.vừa'],[31,4.6,'Á sét-d.mềm'],[72,0,'Sét-cứng']]},
  57:{N0tt:2012,M0tt:330,Q0tt:66,bc:400,lc:550,s:[[7,5.4,'Á sét-nhão'],[33,4.9,'Sét-d.mềm'],[77,4.4,'C.bụi-ch.vừa'],[64,0,'Á cát-cứng']]},
  58:{N0tt:2784,M0tt:328.5,Q0tt:59.7,bc:400,lc:600,s:[[2,5.6,'Á cát-nhão'],[83,4,'C.nhỏ-rời'],[45,4,'Sét-d.cứng'],[107,0,'C.thô-chặt']]},
  59:{N0tt:2524,M0tt:290.3,Q0tt:54.8,bc:400,lc:600,s:[[21,5.5,'Sét-d.nhão'],[28,5.9,'Á cát-d.mềm'],[78,5.7,'C.bụi-ch.vừa'],[104,0,'C.thô-ch.vừa']]},
  60:{N0tt:1346,M0tt:141.3,Q0tt:26.2,bc:300,lc:450,s:[[75,6.1,'C.bụi-rời'],[14,5.6,'Á cát-d.nhão'],[88,7.2,'C.nhỏ-ch.vừa'],[69,0,'Sét-cứng']]},
  61:{N0tt:3357,M0tt:473.3,Q0tt:84.5,bc:450,lc:700,s:[[82,5.1,'C.nhỏ-rời'],[30,5.7,'Á sét-d.mềm'],[48,3.7,'Sét-d.cứng'],[111,0,'C.sạn-chặt']]},
  62:{N0tt:1678,M0tt:243.3,Q0tt:46.8,bc:350,lc:500,s:[[15,6.8,'Á cát-d.nhão'],[47,3.7,'Sét-d.cứng'],[96,5.8,'C.vừa-ch.vừa'],[67,0,'Á sét-cứng']]},
  63:{N0tt:1670,M0tt:257.2,Q0tt:47.6,bc:350,lc:500,s:[[16,6.7,'Á cát-d.nhão'],[35,5.9,'Sét-d.mềm'],[102,5.8,'C.thô-ch.vừa'],[66,0,'Á sét-cứng']]},
  64:{N0tt:2294,M0tt:266.1,Q0tt:46.7,bc:400,lc:550,s:[[18,6.2,'Á sét-d.nhão'],[38,3.5,'Á cát-d.cứng'],[78,4.2,'C.bụi-ch.vừa'],[69,0,'Sét-cứng']]},
  65:{N0tt:4013,M0tt:553.8,Q0tt:92.3,bc:450,lc:700,s:[[24,7.5,'Sét-d.nhão'],[78,5.6,'C.bụi-ch.vừa'],[42,3.7,'Á sét-d.cứng'],[112,0,'C.sạn-chặt']]},
  66:{N0tt:1246,M0tt:130.8,Q0tt:23.8,bc:300,lc:450,s:[[29,7.3,'Á sét-d.mềm'],[86,7,'C.nhỏ-ch.vừa'],[25,5,'Á cát-d.mềm'],[98,0,'C.vừa-chặt']]},
  67:{N0tt:2201,M0tt:270.7,Q0tt:47.5,bc:400,lc:550,s:[[1,5.3,'Á cát-nhão'],[45,3.3,'Sét-d.cứng'],[79,5.2,'C.bụi-ch.vừa'],[68,0,'Á sét-cứng']]},
  68:{N0tt:2196,M0tt:283.3,Q0tt:56.7,bc:400,lc:550,s:[[76,4,'C.bụi-rời'],[36,5.4,'Sét-d.mềm'],[37,4.1,'Á cát-d.cứng'],[67,0,'Á sét-cứng']]},
  69:{N0tt:1847,M0tt:193.9,Q0tt:40.4,bc:400,lc:550,s:[[18,5.9,'Á sét-d.nhão'],[78,3.8,'C.bụi-ch.vừa'],[28,4.4,'Á cát-d.mềm'],[69,0,'Sét-cứng']]},
  70:{N0tt:3362,M0tt:490.9,Q0tt:83.2,bc:450,lc:700,s:[[35,6.4,'Sét-d.mềm'],[26,5.6,'Á cát-d.mềm'],[41,4.1,'Á sét-d.cứng'],[107,0,'C.thô-chặt']]},
  71:{N0tt:1463,M0tt:219.5,Q0tt:44.8,bc:300,lc:450,s:[[14,6.6,'Á cát-d.nhão'],[85,4,'C.nhỏ-ch.vừa'],[55,6.1,'Á sét-n.cứng'],[105,0,'C.thô-chặt']]},
  72:{N0tt:1252,M0tt:175.3,Q0tt:33.1,bc:300,lc:450,s:[[19,5.2,'Á sét-d.nhão'],[78,5,'C.bụi-ch.vừa'],[58,6.5,'Sét-n.cứng'],[62,0,'Á cát-cứng']]},
  73:{N0tt:1905,M0tt:285.8,Q0tt:59.5,bc:400,lc:550,s:[[17,4.9,'Á sét-d.nhão'],[85,3.8,'C.nhỏ-ch.vừa'],[34,4.9,'Sét-d.mềm'],[63,0,'Á cát-cứng']]},
  74:{N0tt:2147,M0tt:277,Q0tt:55.4,bc:400,lc:550,s:[[12,6.4,'Sét-nhão'],[17,5.3,'Á sét-d.nhão'],[101,2.5,'C.thô-ch.vừa'],[61,0,'Á cát-cứng']]},
  75:{N0tt:1846,M0tt:264,Q0tt:48.9,bc:400,lc:550,s:[[24,6.4,'Sét-d.nhão'],[32,5.3,'Á sét-d.mềm'],[102,6,'C.thô-ch.vừa'],[63,0,'Á cát-cứng']]},
  76:{N0tt:2817,M0tt:397.2,Q0tt:72.2,bc:400,lc:600,s:[[5,7,'Á sét-nhão'],[76,4.6,'C.bụi-rời'],[46,4.6,'Sét-d.cứng'],[106,0,'C.thô-chặt']]},
  77:{N0tt:3526,M0tt:469,Q0tt:79.5,bc:450,lc:700,s:[[7,7.4,'Á sét-nhão'],[80,5,'C.bụi-ch.vừa'],[37,3.8,'Á cát-d.cứng'],[110,0,'C.sạn-chặt']]},
  78:{N0tt:3486,M0tt:470.6,Q0tt:84,bc:450,lc:700,s:[[15,6.8,'Á cát-d.nhão'],[23,5,'Sét-d.nhão'],[78,4.4,'C.bụi-ch.vừa'],[110,0,'C.sạn-chặt']]},
  79:{N0tt:2335,M0tt:361.9,Q0tt:63.5,bc:400,lc:550,s:[[26,5,'Á cát-d.mềm'],[43,4,'Á sét-d.cứng'],[86,3.7,'C.nhỏ-ch.vừa'],[72,0,'Sét-cứng']]},
  80:{N0tt:1280,M0tt:160,Q0tt:29.6,bc:300,lc:450,s:[[13,5.4,'Á cát-d.nhão'],[29,6.1,'Á sét-d.mềm'],[78,6.4,'C.bụi-ch.vừa'],[72,0,'Sét-cứng']]},
  81:{N0tt:2269,M0tt:270,Q0tt:47.4,bc:400,lc:550,s:[[10,6.5,'Sét-nhão'],[37,3.5,'Á cát-d.cứng'],[87,4,'C.nhỏ-ch.vừa'],[67,0,'Á sét-cứng']]},
  82:{N0tt:1509,M0tt:188.6,Q0tt:37.7,bc:350,lc:500,s:[[27,4.5,'Á cát-d.mềm'],[29,6.3,'Á sét-d.mềm'],[93,6.4,'C.vừa-ch.vừa'],[71,0,'Sét-cứng']]},
  83:{N0tt:1855,M0tt:218.9,Q0tt:45.6,bc:400,lc:550,s:[[13,5.7,'Á cát-d.nhão'],[88,3.7,'C.nhỏ-ch.vừa'],[36,5.2,'Sét-d.mềm'],[65,0,'Á sét-cứng']]},
  84:{N0tt:2398,M0tt:354.9,Q0tt:75.5,bc:400,lc:550,s:[[73,6.3,'C.bụi-rời'],[47,3.9,'Sét-d.cứng'],[32,4.7,'Á sét-d.mềm'],[105,0,'C.thô-chặt']]},
  85:{N0tt:1568,M0tt:224.2,Q0tt:43.1,bc:350,lc:500,s:[[13,6.2,'Á cát-d.nhão'],[41,3.7,'Á sét-d.cứng'],[80,6.7,'C.bụi-ch.vừa'],[69,0,'Sét-cứng']]},
  86:{N0tt:1318,M0tt:151.6,Q0tt:29.1,bc:300,lc:450,s:[[34,7.6,'Sét-d.mềm'],[85,7.5,'C.nhỏ-ch.vừa'],[29,4,'Á sét-d.mềm'],[105,0,'C.thô-chặt']]},
  87:{N0tt:2555,M0tt:408.8,Q0tt:77.1,bc:400,lc:600,s:[[22,5.1,'Sét-d.nhão'],[31,6,'Á sét-d.mềm'],[39,4,'Á cát-d.cứng'],[103,0,'C.thô-ch.vừa']]},
  88:{N0tt:2074,M0tt:232.3,Q0tt:45.5,bc:400,lc:550,s:[[15,6.4,'Á cát-d.nhão'],[77,3.6,'C.bụi-ch.vừa'],[33,5.1,'Sét-d.mềm'],[100,0,'C.vừa-chặt']]},
  89:{N0tt:2404,M0tt:348.6,Q0tt:65.8,bc:400,lc:550,s:[[13,4.7,'Á cát-d.nhão'],[29,4.6,'Á sét-d.mềm'],[77,3.9,'C.bụi-ch.vừa'],[100,0,'C.vừa-chặt']]},
  90:{N0tt:1415,M0tt:148.6,Q0tt:27.5,bc:300,lc:450,s:[[14,5.1,'Á cát-d.nhão'],[31,5.4,'Á sét-d.mềm'],[86,6.3,'C.nhỏ-ch.vừa'],[70,0,'Sét-cứng']]},
  91:{N0tt:2231,M0tt:292.3,Q0tt:58.5,bc:400,lc:550,s:[[83,4.8,'C.nhỏ-rời'],[24,6,'Sét-d.nhão'],[38,3.6,'Á cát-d.cứng'],[66,0,'Á sét-cứng']]},
  92:{N0tt:1686,M0tt:244.5,Q0tt:50.9,bc:350,lc:500,s:[[19,6.6,'Á sét-d.nhão'],[48,3.5,'Sét-d.cứng'],[95,5.6,'C.vừa-ch.vừa'],[63,0,'Á cát-cứng']]},
  93:{N0tt:3554,M0tt:458.5,Q0tt:81.9,bc:450,lc:700,s:[[16,6.2,'Á cát-d.nhão'],[31,6,'Á sét-d.mềm'],[86,4.1,'C.nhỏ-ch.vừa'],[109,0,'C.sạn-chặt']]},
  94:{N0tt:1414,M0tt:148.5,Q0tt:28.6,bc:300,lc:450,s:[[36,6.7,'Sét-d.mềm'],[93,6.5,'C.vừa-ch.vừa'],[43,4,'Á sét-d.cứng'],[62,0,'Á cát-cứng']]},
  95:{N0tt:2834,M0tt:334.4,Q0tt:60.8,bc:400,lc:600,s:[[6,7.4,'Á sét-nhão'],[84,4.4,'C.nhỏ-rời'],[37,3.9,'Á cát-d.cứng'],[105,0,'C.thô-chặt']]},
  96:{N0tt:2181,M0tt:353.3,Q0tt:70.7,bc:400,lc:550,s:[[73,5,'C.bụi-rời'],[22,5,'Sét-d.nhão'],[41,4.1,'Á sét-d.cứng'],[64,0,'Á cát-cứng']]},
  97:{N0tt:1655,M0tt:195.3,Q0tt:39.1,bc:350,lc:500,s:[[82,4,'C.nhỏ-rời'],[22,6.2,'Sét-d.nhão'],[103,5.5,'C.thô-ch.vừa'],[61,0,'Á cát-cứng']]},
  98:{N0tt:3387,M0tt:355.6,Q0tt:60.3,bc:450,lc:700,s:[[75,5.7,'C.bụi-rời'],[31,6,'Á sét-d.mềm'],[46,4.3,'Sét-d.cứng'],[106,0,'C.thô-chặt']]},
  99:{N0tt:2376,M0tt:320.8,Q0tt:56.3,bc:400,lc:550,s:[[30,6.3,'Á sét-d.mềm'],[39,4.2,'Á cát-d.cứng'],[94,3.1,'C.vừa-ch.vừa'],[71,0,'Sét-cứng']]},
  100:{N0tt:2302,M0tt:326.9,Q0tt:57.3,bc:400,lc:550,s:[[13,4.7,'Á cát-d.nhão'],[46,3.6,'Sét-d.cứng'],[88,4.3,'C.nhỏ-ch.vừa'],[66,0,'Á sét-cứng']]},
  101:{N0tt:1483,M0tt:192.8,Q0tt:35.7,bc:300,lc:450,s:[[22,4,'Sét-d.nhão'],[28,6.1,'Á cát-d.mềm'],[86,7.3,'C.nhỏ-ch.vừa'],[66,0,'Á sét-cứng']]},
  102:{N0tt:1473,M0tt:184.1,Q0tt:34.7,bc:300,lc:450,s:[[23,5.7,'Sét-d.nhão'],[78,4.3,'C.bụi-ch.vừa'],[54,6.4,'Á sét-n.cứng'],[100,0,'C.vừa-chặt']]},
  103:{N0tt:1583,M0tt:239,Q0tt:49.8,bc:350,lc:500,s:[[17,4.9,'Á sét-d.nhão'],[45,3.5,'Sét-d.cứng'],[79,7.1,'C.bụi-ch.vừa'],[61,0,'Á cát-cứng']]},
  104:{N0tt:2279,M0tt:337.3,Q0tt:67.5,bc:400,lc:550,s:[[84,4.6,'C.nhỏ-rời'],[26,5,'Á cát-d.mềm'],[48,3.5,'Sét-d.cứng'],[65,0,'Á sét-cứng']]},
  105:{N0tt:1306,M0tt:137.1,Q0tt:27.4,bc:300,lc:450,s:[[25,4.8,'Á cát-d.mềm'],[33,6.7,'Sét-d.mềm'],[77,7.5,'C.bụi-ch.vừa'],[67,0,'Á sét-cứng']]},
  106:{N0tt:1874,M0tt:290.5,Q0tt:58.1,bc:400,lc:550,s:[[36,5.5,'Sét-d.mềm'],[28,5,'Á cát-d.mềm'],[101,6.3,'C.thô-ch.vừa'],[67,0,'Á sét-cứng']]},
  107:{N0tt:1936,M0tt:274.9,Q0tt:52.9,bc:400,lc:550,s:[[9,5.2,'Sét-nhão'],[78,4.6,'C.bụi-ch.vừa'],[29,5.3,'Á sét-d.mềm'],[62,0,'Á cát-cứng']]},
  108:{N0tt:2136,M0tt:230.7,Q0tt:49.1,bc:400,lc:550,s:[[19,7.2,'Á sét-d.nhão'],[45,3.7,'Sét-d.cứng'],[25,4.5,'Á cát-d.mềm'],[99,0,'C.vừa-chặt']]},
  109:{N0tt:1645,M0tt:238.5,Q0tt:45,bc:350,lc:500,s:[[33,5.4,'Sét-d.mềm'],[80,4.6,'C.bụi-ch.vừa'],[50,6.5,'Á cát-n.cứng'],[108,0,'C.thô-chặt']]},
  110:{N0tt:2345,M0tt:302.5,Q0tt:59.3,bc:400,lc:550,s:[[21,7,'Sét-d.nhão'],[86,3.7,'C.nhỏ-ch.vừa'],[28,6.2,'Á cát-d.mềm'],[106,0,'C.thô-chặt']]},
  111:{N0tt:3592,M0tt:449,Q0tt:80.2,bc:450,lc:700,s:[[17,7.6,'Á sét-d.nhão'],[24,5.3,'Sét-d.nhão'],[40,4.5,'Á cát-d.cứng'],[112,0,'C.sạn-chặt']]},
  112:{N0tt:1514,M0tt:227.1,Q0tt:42.1,bc:350,lc:500,s:[[19,4.3,'Á sét-d.nhão'],[34,6.1,'Sét-d.mềm'],[96,6.3,'C.vừa-ch.vừa'],[107,0,'C.thô-chặt']]},
  113:{N0tt:1247,M0tt:153.4,Q0tt:31.3,bc:300,lc:450,s:[[16,5.7,'Á cát-d.nhão'],[85,3.9,'C.nhỏ-ch.vừa'],[59,6.2,'Sét-n.cứng'],[66,0,'Á sét-cứng']]},
  114:{N0tt:2459,M0tt:329.5,Q0tt:62.2,bc:400,lc:550,s:[[14,5,'Á cát-d.nhão'],[33,4.4,'Sét-d.mềm'],[41,4,'Á sét-d.cứng'],[99,0,'C.vừa-chặt']]},
  115:{N0tt:2868,M0tt:364.2,Q0tt:66.2,bc:400,lc:600,s:[[9,8.2,'Sét-nhão'],[73,5,'C.bụi-rời'],[38,4.2,'Á cát-d.cứng'],[108,0,'C.thô-chặt']]},
  116:{N0tt:1431,M0tt:193.2,Q0tt:38.6,bc:300,lc:450,s:[[26,5.3,'Á cát-d.mềm'],[35,5.8,'Sét-d.mềm'],[85,7,'C.nhỏ-ch.vừa'],[65,0,'Á sét-cứng']]},
  117:{N0tt:2587,M0tt:375.1,Q0tt:70.8,bc:400,lc:600,s:[[15,6,'Á cát-d.nhão'],[32,5.6,'Á sét-d.mềm'],[86,4.5,'C.nhỏ-ch.vừa'],[102,0,'C.thô-ch.vừa']]},
  118:{N0tt:1729,M0tt:268,Q0tt:51.5,bc:350,lc:500,s:[[23,7,'Sét-d.nhão'],[44,3.6,'Á sét-d.cứng'],[94,5.3,'C.vừa-ch.vừa'],[107,0,'C.thô-chặt']]},
  119:{N0tt:2249,M0tt:332.9,Q0tt:66.6,bc:400,lc:550,s:[[74,4.2,'C.bụi-rời'],[18,6,'Á sét-d.nhão'],[45,4.3,'Sét-d.cứng'],[63,0,'Á cát-cứng']]},
  120:{N0tt:1310,M0tt:137.6,Q0tt:25,bc:300,lc:450,s:[[27,6.5,'Á cát-d.mềm'],[96,6.2,'C.vừa-ch.vừa'],[42,4.8,'Á sét-d.cứng'],[106,0,'C.thô-chặt']]},
  121:{N0tt:1603,M0tt:208.4,Q0tt:40.1,bc:350,lc:500,s:[[21,5.1,'Sét-d.nhão'],[37,3.9,'Á cát-d.cứng'],[78,7.5,'C.bụi-ch.vừa'],[105,0,'C.thô-chặt']]},
  122:{N0tt:1844,M0tt:295,Q0tt:59,bc:400,lc:550,s:[[5,4,'Á sét-nhão'],[27,5.2,'Á cát-d.mềm'],[79,4.8,'C.bụi-ch.vừa'],[72,0,'Sét-cứng']]},
  123:{N0tt:3621,M0tt:496.1,Q0tt:88.6,bc:450,lc:700,s:[[18,6,'Á sét-d.nhão'],[27,4.5,'Á cát-d.mềm'],[79,4.9,'C.bụi-ch.vừa'],[111,0,'C.sạn-chặt']]},
  124:{N0tt:2418,M0tt:302.3,Q0tt:53,bc:400,lc:550,s:[[73,4.8,'C.bụi-rời'],[44,4.3,'Á sét-d.cứng'],[95,2.9,'C.vừa-ch.vừa'],[70,0,'Sét-cứng']]},
  125:{N0tt:1357,M0tt:128.9,Q0tt:23.9,bc:300,lc:450,s:[[17,6.6,'Á sét-d.nhão'],[25,5.5,'Á cát-d.mềm'],[80,6.9,'C.bụi-ch.vừa'],[107,0,'C.thô-chặt']]},
  126:{N0tt:2345,M0tt:316.6,Q0tt:55.5,bc:400,lc:550,s:[[22,5,'Sét-d.nhão'],[38,3.4,'Á cát-d.cứng'],[80,5.3,'C.bụi-ch.vừa'],[65,0,'Á sét-cứng']]},
  127:{N0tt:3426,M0tt:404.3,Q0tt:68.5,bc:450,lc:700,s:[[76,5.3,'C.bụi-rời'],[35,5.8,'Sét-d.mềm'],[38,3.9,'Á cát-d.cứng'],[105,0,'C.thô-chặt']]},
  128:{N0tt:1532,M0tt:229.8,Q0tt:43.4,bc:350,lc:500,s:[[17,5,'Á sét-d.nhão'],[77,4.6,'C.bụi-ch.vừa'],[52,6.3,'Á cát-n.cứng'],[97,0,'C.vừa-chặt']]},
  129:{N0tt:2168,M0tt:303.5,Q0tt:59.5,bc:400,lc:550,s:[[23,5,'Sét-d.nhão'],[37,4.3,'Á cát-d.cứng'],[29,4.8,'Á sét-d.mềm'],[98,0,'C.vừa-chặt']]},
  130:{N0tt:1381,M0tt:145,Q0tt:27.9,bc:300,lc:450,s:[[32,7.4,'Á sét-d.mềm'],[93,7,'C.vừa-ch.vừa'],[47,5,'Sét-d.cứng'],[107,0,'C.thô-chặt']]},
  131:{N0tt:1952,M0tt:263.5,Q0tt:54.9,bc:400,lc:550,s:[[21,5.8,'Sét-d.nhão'],[86,3.5,'C.nhỏ-ch.vừa'],[30,4.5,'Á sét-d.mềm'],[61,0,'Á cát-cứng']]},
  132:{N0tt:2881,M0tt:446.6,Q0tt:81.2,bc:400,lc:600,s:[[10,6.3,'Sét-nhão'],[81,4.5,'C.nhỏ-rời'],[42,4.4,'Á sét-d.cứng'],[107,0,'C.thô-chặt']]},
  133:{N0tt:3619,M0tt:466.9,Q0tt:79.1,bc:450,lc:700,s:[[8,8.2,'Á sét-nhão'],[88,4.3,'C.nhỏ-ch.vừa'],[45,4.6,'Sét-d.cứng'],[109,0,'C.sạn-chặt']]},
  134:{N0tt:1486,M0tt:208,Q0tt:42.5,bc:300,lc:450,s:[[24,6.5,'Sét-d.nhão'],[86,4.2,'C.nhỏ-ch.vừa'],[53,5.9,'Á sét-n.cứng'],[106,0,'C.thô-chặt']]},
  135:{N0tt:1532,M0tt:222.1,Q0tt:44.4,bc:350,lc:500,s:[[31,5.2,'Á sét-d.mềm'],[25,6.6,'Á cát-d.mềm'],[95,5.7,'C.vừa-ch.vừa'],[72,0,'Sét-cứng']]},
  136:{N0tt:2294,M0tt:266.1,Q0tt:56.6,bc:400,lc:550,s:[[17,8,'Á sét-d.nhão'],[39,3.3,'Á cát-d.cứng'],[36,5.8,'Sét-d.mềm'],[107,0,'C.thô-chặt']]},
  137:{N0tt:2612,M0tt:326.5,Q0tt:61.6,bc:400,lc:600,s:[[16,5.2,'Á cát-d.nhão'],[36,5,'Sét-d.mềm'],[43,4.2,'Á sét-d.cứng'],[101,0,'C.thô-ch.vừa']]},
  138:{N0tt:1424,M0tt:188,Q0tt:37.6,bc:300,lc:450,s:[[33,5,'Sét-d.mềm'],[30,5.8,'Á sét-d.mềm'],[77,6.8,'C.bụi-ch.vừa'],[108,0,'C.thô-chặt']]},
  139:{N0tt:1612,M0tt:225.7,Q0tt:47,bc:350,lc:500,s:[[83,5.5,'C.nhỏ-rời'],[38,3.6,'Á cát-d.cứng'],[77,7.7,'C.bụi-ch.vừa'],[65,0,'Á sét-cứng']]},
  140:{N0tt:1225,M0tt:132.3,Q0tt:25,bc:300,lc:450,s:[[15,6.5,'Á cát-d.nhão'],[77,4.8,'C.bụi-ch.vừa'],[60,6,'Sét-n.cứng'],[105,0,'C.thô-chặt']]},
  141:{N0tt:3675,M0tt:532.9,Q0tt:95.2,bc:450,lc:700,s:[[21,6.7,'Sét-d.nhão'],[15,5.5,'Á cát-d.nhão'],[87,3.6,'C.nhỏ-ch.vừa'],[110,0,'C.sạn-chặt']]},
  142:{N0tt:1895,M0tt:293.7,Q0tt:58.7,bc:400,lc:550,s:[[6,6.8,'Á sét-nhão'],[15,4.9,'Á cát-d.nhão'],[87,4.2,'C.nhỏ-ch.vừa'],[71,0,'Sét-cứng']]},
  143:{N0tt:1551,M0tt:198.5,Q0tt:40.5,bc:350,lc:500,s:[[18,6.1,'Á sét-d.nhão'],[85,3.8,'C.nhỏ-ch.vừa'],[51,6.7,'Á cát-n.cứng'],[105,0,'C.thô-chặt']]},
  144:{N0tt:2915,M0tt:466.4,Q0tt:84.8,bc:400,lc:600,s:[[3,5,'Á cát-nhão'],[19,5.2,'Á sét-d.nhão'],[77,4.6,'C.bụi-ch.vừa'],[106,0,'C.thô-chặt']]},
  145:{N0tt:1274,M0tt:133.8,Q0tt:25.7,bc:300,lc:450,s:[[30,5.4,'Á sét-d.mềm'],[85,7.2,'C.nhỏ-ch.vừa'],[45,5.3,'Sét-d.cứng'],[61,0,'Á cát-cứng']]},
  146:{N0tt:2503,M0tt:320.4,Q0tt:60.4,bc:400,lc:600,s:[[17,6.4,'Á sét-d.nhão'],[34,4.7,'Sét-d.mềm'],[85,4.4,'C.nhỏ-ch.vừa'],[98,0,'C.vừa-chặt']]},
  147:{N0tt:2283,M0tt:296.8,Q0tt:59.4,bc:400,lc:550,s:[[81,4.1,'C.nhỏ-rời'],[34,5.1,'Sét-d.mềm'],[42,3.5,'Á sét-d.cứng'],[62,0,'Á cát-cứng']]},
  148:{N0tt:2467,M0tt:281.2,Q0tt:49.3,bc:400,lc:550,s:[[81,5,'C.nhỏ-rời'],[40,3.7,'Á cát-d.cứng'],[96,3.2,'C.vừa-ch.vừa'],[69,0,'Sét-cứng']]},
  149:{N0tt:3685,M0tt:497.5,Q0tt:84.3,bc:450,lc:700,s:[[11,9,'Sét-nhão'],[48,4.1,'Sét-d.cứng'],[85,4.2,'C.nhỏ-ch.vừa'],[112,0,'C.sạn-chặt']]},
  150:{N0tt:2384,M0tt:262.2,Q0tt:46,bc:400,lc:550,s:[[25,5.8,'Á cát-d.mềm'],[77,4.5,'C.bụi-ch.vừa'],[47,3.5,'Sét-d.cứng'],[68,0,'Á sét-cứng']]},
  151:{N0tt:1527,M0tt:190.9,Q0tt:35.3,bc:350,lc:500,s:[[23,5.4,'Sét-d.nhão'],[30,5.1,'Á sét-d.mềm'],[94,6,'C.vừa-ch.vừa'],[64,0,'Á cát-cứng']]},
  152:{N0tt:2191,M0tt:302.4,Q0tt:64.3,bc:400,lc:550,s:[[76,4.8,'C.bụi-rời'],[41,4.5,'Á sét-d.cứng'],[26,4,'Á cát-d.mềm'],[97,0,'C.vừa-chặt']]},
  153:{N0tt:3463,M0tt:425.9,Q0tt:72.2,bc:450,lc:700,s:[[83,5.1,'C.nhỏ-rời'],[27,6.2,'Á cát-d.mềm'],[42,3.4,'Á sét-d.cứng'],[108,0,'C.thô-chặt']]},
  154:{N0tt:1375,M0tt:199.4,Q0tt:39.9,bc:300,lc:450,s:[[29,5.1,'Á sét-d.mềm'],[34,6.2,'Sét-d.mềm'],[79,8.2,'C.bụi-ch.vừa'],[64,0,'Á cát-cứng']]},
  155:{N0tt:4097,M0tt:573.6,Q0tt:95.6,bc:450,lc:700,s:[[28,8.1,'Á cát-d.mềm'],[47,4.4,'Sét-d.cứng'],[87,4.2,'C.nhỏ-ch.vừa'],[111,0,'C.sạn-chặt']]},
  156:{N0tt:3844,M0tt:538.2,Q0tt:96.1,bc:450,lc:700,s:[[22,6.5,'Sét-d.nhão'],[19,4.9,'Á sét-d.nhão'],[80,5,'C.bụi-ch.vừa'],[109,0,'C.sạn-chặt']]},
  157:{N0tt:1493,M0tt:216.5,Q0tt:40.8,bc:300,lc:450,s:[[25,5,'Á cát-d.mềm'],[79,4.9,'C.bụi-ch.vừa'],[56,5.8,'Á sét-n.cứng'],[107,0,'C.thô-chặt']]},
  158:{N0tt:1761,M0tt:221.9,Q0tt:42.7,bc:350,lc:500,s:[[10,5,'Sét-nhão'],[79,4.4,'C.bụi-ch.vừa'],[25,4.3,'Á cát-d.mềm'],[68,0,'Á sét-cứng']]},
  159:{N0tt:2546,M0tt:381.9,Q0tt:72.1,bc:400,lc:600,s:[[18,5.7,'Á sét-d.nhão'],[25,4.3,'Á cát-d.mềm'],[45,3.8,'Sét-d.cứng'],[97,0,'C.vừa-chặt']]},
  160:{N0tt:2241,M0tt:239.8,Q0tt:47,bc:400,lc:550,s:[[13,6.7,'Á cát-d.nhão'],[43,3.5,'Á sét-d.cứng'],[35,5,'Sét-d.mềm'],[108,0,'C.thô-chặt']]},
  161:{N0tt:1345,M0tt:161.4,Q0tt:31,bc:300,lc:450,s:[[28,7.3,'Á cát-d.mềm'],[95,6,'C.vừa-ch.vừa'],[46,4.2,'Sét-d.cứng'],[66,0,'Á sét-cứng']]},
  162:{N0tt:1667,M0tt:241.7,Q0tt:46.5,bc:350,lc:500,s:[[15,6.6,'Á cát-d.nhão'],[44,4,'Á sét-d.cứng'],[88,6.3,'C.nhỏ-ch.vừa'],[71,0,'Sét-cứng']]},
  163:{N0tt:1578,M0tt:216.2,Q0tt:40.8,bc:350,lc:500,s:[[21,5.2,'Sét-d.nhão'],[78,4.7,'C.bụi-ch.vừa'],[50,6.9,'Á cát-n.cứng'],[98,0,'C.vừa-chặt']]},
  164:{N0tt:1538,M0tt:223,Q0tt:45.5,bc:350,lc:500,s:[[36,5,'Sét-d.mềm'],[88,3.7,'C.nhỏ-ch.vừa'],[53,6.7,'Á sét-n.cứng'],[61,0,'Á cát-cứng']]},
  165:{N0tt:1946,M0tt:291.9,Q0tt:58.4,bc:400,lc:550,s:[[3,5.4,'Á cát-nhão'],[31,5,'Á sét-d.mềm'],[95,3,'C.vừa-ch.vừa'],[70,0,'Sét-cứng']]},
  166:{N0tt:2315,M0tt:351.9,Q0tt:70.4,bc:400,lc:550,s:[[82,4.5,'C.nhỏ-rời'],[30,5.7,'Á sét-d.mềm'],[46,4,'Sét-d.cứng'],[61,0,'Á cát-cứng']]},
  167:{N0tt:1423,M0tt:202.1,Q0tt:37.4,bc:300,lc:450,s:[[18,4.5,'Á sét-d.nhão'],[27,5.9,'Á cát-d.mềm'],[88,6.7,'C.nhỏ-ch.vừa'],[105,0,'C.thô-chặt']]},
  168:{N0tt:2649,M0tt:360.3,Q0tt:68,bc:400,lc:600,s:[[73,4.5,'C.bụi-rời'],[25,6.2,'Á cát-d.mềm'],[47,4.4,'Sét-d.cứng'],[104,0,'C.thô-ch.vừa']]},
  169:{N0tt:2185,M0tt:349.6,Q0tt:68.5,bc:400,lc:550,s:[[16,4.9,'Á cát-d.nhão'],[46,3.9,'Sét-d.cứng'],[30,5.5,'Á sét-d.mềm'],[104,0,'C.thô-ch.vừa']]},
  170:{N0tt:2936,M0tt:346.4,Q0tt:63,bc:400,lc:600,s:[[4,8,'Á cát-nhão'],[23,6.5,'Sét-d.nhão'],[43,4.2,'Á sét-d.cứng'],[105,0,'C.thô-chặt']]},
  171:{N0tt:1399,M0tt:125.9,Q0tt:22.9,bc:300,lc:450,s:[[35,6.4,'Sét-d.mềm'],[94,6.7,'C.vừa-ch.vừa'],[39,4.5,'Á cát-d.cứng'],[108,0,'C.thô-chặt']]},
  172:{N0tt:3106,M0tt:437.9,Q0tt:74.2,bc:450,lc:700,s:[[15,6.7,'Á cát-d.nhão'],[41,3.7,'Á sét-d.cứng'],[77,5.3,'C.bụi-ch.vừa'],[108,0,'C.thô-chặt']]},
  173:{N0tt:2335,M0tt:268.5,Q0tt:47.1,bc:400,lc:550,s:[[5,7.2,'Á sét-nhão'],[45,4,'Sét-d.cứng'],[77,4.6,'C.bụi-ch.vừa'],[64,0,'Á cát-cứng']]},
  174:{N0tt:2587,M0tt:375.1,Q0tt:70.8,bc:400,lc:600,s:[[75,4,'C.bụi-rời'],[30,4.8,'Á sét-d.mềm'],[37,3.7,'Á cát-d.cứng'],[100,0,'C.vừa-chặt']]},
  175:{N0tt:2427,M0tt:279.1,Q0tt:49,bc:400,lc:550,s:[[34,6.1,'Sét-d.mềm'],[85,3.9,'C.nhỏ-ch.vừa'],[39,3.2,'Á cát-d.cứng'],[67,0,'Á sét-cứng']]},
  176:{N0tt:1592,M0tt:230.8,Q0tt:47.1,bc:350,lc:500,s:[[22,6.8,'Sét-d.nhão'],[86,4.5,'C.nhỏ-ch.vừa'],[49,6,'Á cát-n.cứng'],[106,0,'C.thô-chặt']]},
  177:{N0tt:1683,M0tt:252.5,Q0tt:52.6,bc:350,lc:500,s:[[19,6.3,'Á sét-d.nhão'],[47,3.8,'Sét-d.cứng'],[87,6.6,'C.nhỏ-ch.vừa'],[107,0,'C.thô-chặt']]},
  178:{N0tt:2381,M0tt:307.1,Q0tt:53.9,bc:400,lc:550,s:[[9,6.3,'Sét-nhão'],[41,3.9,'Á sét-d.cứng'],[85,3.8,'C.nhỏ-ch.vừa'],[63,0,'Á cát-cứng']]},
  179:{N0tt:3508,M0tt:498.1,Q0tt:84.4,bc:450,lc:700,s:[[84,4.6,'C.nhỏ-rời'],[32,6.7,'Á sét-d.mềm'],[39,3.6,'Á cát-d.cứng'],[107,0,'C.thô-chặt']]},
  180:{N0tt:1403,M0tt:174,Q0tt:32.2,bc:300,lc:450,s:[[21,6.9,'Sét-d.nhão'],[26,5.7,'Á cát-d.mềm'],[78,9,'C.bụi-ch.vừa'],[68,0,'Á sét-cứng']]},
  181:{N0tt:1792,M0tt:241.9,Q0tt:50.4,bc:350,lc:500,s:[[22,5.3,'Sét-d.nhão'],[87,4,'C.nhỏ-ch.vừa'],[26,5.7,'Á cát-d.mềm'],[67,0,'Á sét-cứng']]},
  182:{N0tt:1505,M0tt:195.7,Q0tt:39.9,bc:350,lc:500,s:[[26,6.4,'Á cát-d.mềm'],[87,4.1,'C.nhỏ-ch.vừa'],[55,6.5,'Á sét-n.cứng'],[70,0,'Sét-cứng']]},
  183:{N0tt:1568,M0tt:216.4,Q0tt:43.3,bc:350,lc:500,s:[[35,5.2,'Sét-d.mềm'],[26,6.5,'Á cát-d.mềm'],[93,6.5,'C.vừa-ch.vừa'],[108,0,'C.thô-chặt']]},
  184:{N0tt:2239,M0tt:335.9,Q0tt:71.5,bc:400,lc:550,s:[[20,5.3,'Á sét-d.nhão'],[85,4.1,'C.nhỏ-ch.vừa'],[34,5,'Sét-d.mềm'],[103,0,'C.thô-ch.vừa']]},
  185:{N0tt:1992,M0tt:288.8,Q0tt:57.8,bc:400,lc:550,s:[[4,6.1,'Á cát-nhão'],[19,4.8,'Á sét-d.nhão'],[103,3.2,'C.thô-ch.vừa'],[69,0,'Sét-cứng']]},
  186:{N0tt:1972,M0tt:266.2,Q0tt:53.2,bc:400,lc:550,s:[[1,5,'Á cát-nhão'],[35,4.6,'Sét-d.mềm'],[78,4.6,'C.bụi-ch.vừa'],[68,0,'Á sét-cứng']]},
  187:{N0tt:3752,M0tt:544,Q0tt:92.2,bc:450,lc:700,s:[[12,8.5,'Sét-nhão'],[44,4.3,'Á sét-d.cứng'],[86,4,'C.nhỏ-ch.vừa'],[111,0,'C.sạn-chặt']]},
  188:{N0tt:2962,M0tt:399.9,Q0tt:72.7,bc:400,lc:600,s:[[7,5.2,'Á sét-nhão'],[24,5.8,'Sét-d.nhão'],[85,4.5,'C.nhỏ-ch.vừa'],[108,0,'C.thô-chặt']]},
  189:{N0tt:2676,M0tt:345.2,Q0tt:65.1,bc:400,lc:600,s:[[74,5,'C.bụi-rời'],[33,6.6,'Sét-d.mềm'],[44,4.5,'Á sét-d.cứng'],[103,0,'C.thô-ch.vừa']]},
  190:{N0tt:3155,M0tt:394.4,Q0tt:66.8,bc:450,lc:700,s:[[19,7.3,'Á sét-d.nhão'],[33,4.8,'Sét-d.mềm'],[37,3.8,'Á cát-d.cứng'],[107,0,'C.thô-chặt']]},
  191:{N0tt:1454,M0tt:210.8,Q0tt:42.2,bc:300,lc:450,s:[[30,5.2,'Á sét-d.mềm'],[36,5.3,'Sét-d.mềm'],[87,7.5,'C.nhỏ-ch.vừa'],[62,0,'Á cát-cứng']]},
  192:{N0tt:2486,M0tt:397.8,Q0tt:69.8,bc:400,lc:550,s:[[76,4,'C.bụi-rời'],[86,4.2,'C.nhỏ-ch.vừa'],[48,4,'Sét-d.cứng'],[66,0,'Á sét-cứng']]},
  193:{N0tt:1706,M0tt:196.2,Q0tt:37.7,bc:350,lc:500,s:[[23,5.7,'Sét-d.nhão'],[40,3.3,'Á cát-d.cứng'],[86,6.7,'C.nhỏ-ch.vừa'],[67,0,'Á sét-cứng']]},
  194:{N0tt:1613,M0tt:225.8,Q0tt:42.6,bc:350,lc:500,s:[[29,4.9,'Á sét-d.mềm'],[79,4.4,'C.bụi-ch.vừa'],[52,6.8,'Á cát-n.cứng'],[71,0,'Sét-cứng']]},
  195:{N0tt:2432,M0tt:335.6,Q0tt:58.9,bc:400,lc:550,s:[[17,6,'Á sét-d.nhão'],[46,3.5,'Sét-d.cứng'],[86,3.5,'C.nhỏ-ch.vừa'],[62,0,'Á cát-cứng']]},
  196:{N0tt:1362,M0tt:149.8,Q0tt:27.2,bc:300,lc:450,s:[[31,5.5,'Á sét-d.mềm'],[94,6.8,'C.vừa-ch.vừa'],[38,3.5,'Á cát-d.cứng'],[70,0,'Sét-cứng']]},
  197:{N0tt:2286,M0tt:354.3,Q0tt:69.5,bc:400,lc:550,s:[[24,6.7,'Sét-d.nhão'],[42,3.6,'Á sét-d.cứng'],[27,4.9,'Á cát-d.mềm'],[102,0,'C.thô-ch.vừa']]},
  198:{N0tt:1836,M0tt:262.5,Q0tt:50.5,bc:400,lc:550,s:[[1,6.2,'Á cát-nhão'],[80,4.2,'C.bụi-ch.vừa'],[35,4,'Sét-d.mềm'],[66,0,'Á sét-cứng']]},
  199:{N0tt:2015,M0tt:322.4,Q0tt:64.5,bc:400,lc:550,s:[[2,6.6,'Á cát-nhão'],[23,4.5,'Sét-d.nhão'],[86,4.2,'C.nhỏ-ch.vừa'],[67,0,'Á sét-cứng']]},
  200:{N0tt:1616,M0tt:229.5,Q0tt:42.5,bc:350,lc:500,s:[[74,4.5,'C.bụi-rời'],[19,5,'Á sét-d.nhão'],[104,5.6,'C.thô-ch.vừa'],[65,0,'Á sét-cứng']]},
  201:{N0tt:2548,M0tt:384.7,Q0tt:67.5,bc:400,lc:600,s:[[84,4.5,'C.nhỏ-rời'],[78,4.7,'C.bụi-ch.vừa'],[40,3.5,'Á cát-d.cứng'],[65,0,'Á sét-cứng']]},
  202:{N0tt:2993,M0tt:457.9,Q0tt:83.3,bc:400,lc:600,s:[[8,4.5,'Á sét-nhão'],[13,7,'Á cát-d.nhão'],[47,3.9,'Sét-d.cứng'],[107,0,'C.thô-chặt']]},
  203:{N0tt:2047,M0tt:235.4,Q0tt:47.1,bc:400,lc:550,s:[[73,5.5,'C.bụi-rời'],[28,6.1,'Á cát-d.mềm'],[43,4.3,'Á sét-d.cứng'],[72,0,'Sét-cứng']]},
  204:{N0tt:1516,M0tt:203.1,Q0tt:38.3,bc:350,lc:500,s:[[35,4.9,'Sét-d.mềm'],[80,4,'C.bụi-ch.vừa'],[54,5.7,'Á sét-n.cứng'],[108,0,'C.thô-chặt']]},
  205:{N0tt:2632,M0tt:329,Q0tt:62.1,bc:400,lc:600,s:[[76,4.7,'C.bụi-rời'],[26,5.4,'Á cát-d.mềm'],[46,3.5,'Sét-d.cứng'],[99,0,'C.vừa-chặt']]},
  206:{N0tt:2497,M0tt:329.6,Q0tt:57.8,bc:400,lc:550,s:[[21,5.3,'Sét-d.nhão'],[42,3.4,'Á sét-d.cứng'],[78,4.8,'C.bụi-ch.vừa'],[61,0,'Á cát-cứng']]},
  207:{N0tt:2337,M0tt:362.2,Q0tt:77.1,bc:400,lc:550,s:[[81,5.5,'C.nhỏ-rời'],[38,3.8,'Á cát-d.cứng'],[31,5.8,'Á sét-d.mềm'],[101,0,'C.thô-ch.vừa']]},
  208:{N0tt:1297,M0tt:149.2,Q0tt:27.1,bc:300,lc:450,s:[[33,6.3,'Sét-d.mềm'],[86,7.3,'C.nhỏ-ch.vừa'],[37,4.4,'Á cát-d.cứng'],[65,0,'Á sét-cứng']]},
  209:{N0tt:1637,M0tt:245.6,Q0tt:50.1,bc:350,lc:500,s:[[30,6.3,'Á sét-d.mềm'],[87,3.9,'C.nhỏ-ch.vừa'],[51,5.7,'Á cát-n.cứng'],[107,0,'C.thô-chặt']]},
  210:{N0tt:1719,M0tt:220,Q0tt:45.8,bc:350,lc:500,s:[[75,4.9,'C.bụi-rời'],[48,3.4,'Sét-d.cứng'],[85,6.9,'C.nhỏ-ch.vừa'],[63,0,'Á cát-cứng']]},
};

var NM=(function(){
  var K={p1:'nmong_p1',p2:'nmong_p2',p3:'nmong_p3'};
  var LOAD_KEYS=['N0tt','M0tt','Q0tt','N0tc','M0tc','Q0tc','bc','lc','mnn'];

  /* ── đọc / ghi localStorage ── */
  function rd(k){try{var o=JSON.parse(localStorage.getItem(k)||'{}');return(o&&typeof o==='object')?o:{};}catch(e){return {};}}
  function wr(k,o){try{localStorage.setItem(k,JSON.stringify(o));return true;}catch(e){return false;}}
  function patch(k,obj){var d=rd(k);for(var p in obj){if(obj[p]!==undefined)d[p]=obj[p];}wr(k,d);return d;}

  /* ── số: chấp nhận dấu phẩy thập phân ("18,5" → 18.5) ── */
  function num(v){
    if(typeof v==='number')return isNaN(v)?0:v;
    var x=parseFloat(String(v==null?'':v).replace(',','.'));
    return isNaN(x)?0:x;
  }

  /* ── tra 1 lớp đất theo số hiệu → đối tượng đủ trường (cùng dạng m01_soils) ── */
  function soil(sh,h,name,i){
    sh=parseInt(sh);var d=DB[sh];if(!d)return null;
    var isDinh=d.t==='d';
    var WL=isDinh?(d.WL||''):'',WP=isDinh?(d.WP||''):'';
    var W=num(d.W),del=num(d.del)||2.68,g=num(d.g)||18;
    var A=isDinh?num(WL)-num(WP):0,B=(isDinh&&A)?(W-num(WP))/A:null;
    var gk=g/(1+0.01*W),e0=del*9.81/gk-1;
    var gbh=(del+e0)*9.81/(1+e0),gdn=(del-1)*9.81/(1+e0);
    var isGood=isDinh?((A<7)?(B<=1):(B<0.5)):(num(d.N)>10);
    return {sh:sh,name:name||('Lớp '+((i||0)+1)),h:num(h),isDinh:isDinh,
      gk:+gk.toFixed(3),e0:+e0.toFixed(4),gbh:+gbh.toFixed(3),gdn:+gdn.toFixed(3),
      phi:d.phi,c:isDinh?d.c:0,E0:'',isGood:isGood,g:d.g,W:d.W,del:d.del,
      WL:WL,WP:WP,spt:d.N,qc:d.qc,ep:d.ep||null};
  }

  /* ── Phần 2 (móng băng): tải T/m dài + địa chất dùng chung từ Phần 1 ── */
  function seedP2(n,d1,reset){
    var x=DB_P2[n];if(!x)return;
    var p2=reset?{}:rd(K.p2);
    var r1=function(v){return Math.round((+v)*10+1e-6)/10;};          // file Excel làm tròn tải tính toán (T/m) 1 chữ số thập phân
    var kn=function(v){return +(r1(v)*10).toFixed(1);};     // app dùng kN/m, kN.m/m
    var tc=function(v){return +(v/1.15).toFixed(2);};
    p2.N0tt_b=kn(x[0]);p2.M0tt_b=kn(x[1]);p2.Q0tt_b=kn(x[2]);
    p2.N0tc_b=tc(p2.N0tt_b);p2.M0tc_b=tc(p2.M0tt_b);p2.Q0tc_b=tc(p2.Q0tt_b);
    p2.bt_b=x[3];
    if(d1.mnn!==undefined)p2.mnn_b=d1.mnn;
    p2.soils=d1.soils;
    p2.de_so=n;
    wr(K.p2,p2);
  }
  /* Hệ số a trong E0 = a·qc — bảng "Xác định mô đun biến dạng E0" (sheet BTra_VA của MN_FILE TINH.xlsm), lấy giá trị giữa khoảng.
     Trong Excel ô a do giảng viên gõ tay nên đây là quy tắc gợi ý; sinh viên có thể sửa E0 ở P3·M01. */
  function coefA(s){
    var qc=(num(s.qc)||0)*1000; // kPa
    if(!s.isDinh)return 2.25;                       // cát: 1,5 – 3
    var A=num(s.WL)-num(s.WP),B=(s.B===''||s.B===undefined||s.B===null)?((A?(num(s.W)-num(s.WP))/A:0)):num(s.B);
    if(A>0&&A<7)return 4;                            // cát pha (á cát): 3 – 5
    if(B<=0.5)return qc>1500?6.5:4.5;                // sét, sét pha dẻo cứng/cứng: 5–8 (qc>1500) hoặc 3–6
    return qc>700?5.5:4.5;                           // sét, sét pha dẻo mềm/dẻo chảy: 4–7 (qc>700) hoặc 3–6
  }
  /* ── Phần 3 (móng cọc): đề riêng có 4 lớp đất, tải đổi T → kN ── */
  function seedP3(n,reset){
    var x=DB_P3[n];if(!x)return;
    var p3=reset?{}:rd(K.p3);
    var f1=function(v){return +(v/1.15).toFixed(1);};
    var kn=function(v){return Math.round(+v);}; // file Excel làm tròn tải (T) 1 chữ số thập phân ⇒ kN là số nguyên
    p3.N0tt=kn(x.N0tt);p3.M0tt=kn(x.M0tt);p3.Q0tt=kn(x.Q0tt);
    p3.N0tc=f1(p3.N0tt);p3.M0tc=f1(p3.M0tt);p3.Q0tc=f1(p3.Q0tt);
    p3.bc=x.bc;p3.lc=x.lc;
    p3.soils=x.s.map(function(q,i){
      var s=soil(q[0],q[1],q[2],i);if(!s)return null;
      var B=(s.isDinh&&num(s.WL)-num(s.WP))?(num(s.W)-num(s.WP))/(num(s.WL)-num(s.WP)):'';
      return {sh:s.sh,name:s.name,h:s.h,spt:s.spt,g:s.g,phi:s.phi,c:s.c,gdn:s.gdn,E0:+(coefA(s)*num(s.qc)).toFixed(2),qc:s.qc,B:(B===''?'':+B.toFixed(2)),W:s.W,del:s.del,isDinh:s.isDinh};
    });
    p3.de_so=n;
    wr(K.p3,p3);
  }

  /* ── nạp một đề cho CẢ 3 PHẦN: tải trọng + địa chất tra sẵn.
        Đổi sang đề KHÁC → xóa kết quả của đề cũ ở p1/p2/p3. force=true: nạp lại số liệu đề (đè ô đã sửa).
        Trả {ok, changed, de, msg}. ── */
  function applyDe(n,force){
    n=parseInt(n);
    if(!n||n<1||n>210)return {ok:false,msg:'Nhập số đề hợp lệ (1–210).'};
    var de=DB_DE[n];
    if(!de)return {ok:false,msg:'Đề '+n+' chưa có trong DB — nhập thủ công.'};
    var old=rd(K.p1);
    var changed=String(old.de_so||'')!==String(n);
    var d=changed?{}:old;
    if(changed){wr(K.p2,{});wr(K.p3,{});}
    LOAD_KEYS.forEach(function(k){if(de[k]!==undefined)d[k]=de[k];});
    if(changed||force||!d.soils||!d.soils.length){
      d.soils=de.soils.map(function(s,i){return soil(s.sh,s.h,s.name,i);});
    }
    d.de_so=n;
    wr(K.p1,d);
    var redo=changed||force;
    if(redo)[K.p1,K.p2,K.p3].forEach(function(k){var o=rd(k);Object.keys(o).forEach(function(q){if(q.indexOf('ui_')===0)delete o[q];});wr(k,o);});
    var p2=rd(K.p2),p3=rd(K.p3);
    if(redo||!p2.N0tt_b)seedP2(n,d,false);
    if(redo||!p3.N0tt)seedP3(n,false);
    return {ok:true,changed:changed,de:de,msg:'Đã nạp đề '+n+' cho cả 3 phần — N₀tc = '+de.N0tc+' kN.'};
  }

  /* ── điền dữ liệu từ obj vào các ô: map = {khoá:'id-ô'}; chỉ ghi vào ô đang trống
        (trừ khi force) để không đè số SV vừa sửa. Trả số ô đã điền. ── */
  function fill(map,obj,force){
    var n=0;
    for(var k in map){
      var el=document.getElementById(map[k]);
      if(!el||obj[k]===undefined||obj[k]===null||obj[k]==='')continue;
      if(force||el.value===''||el.value==null){el.value=obj[k];n++;}
    }
    return n;
  }

  /* ── tự lưu: mỗi lần SV sửa ô trong map → ghi ngay vào khoá storage.
        map = {khoá:'id-ô'}. Không cần bấm nút “Lưu/Chuyển module”. ── */
  function autoSave(storeKey,map,extra){
    var t=null;
    function save(){
      var o={};
      for(var k in map){
        var el=document.getElementById(map[k]);if(!el)continue;
        var v=el.value;
        if(v==='')continue;
        o[k]=(el.type==='number'||/^-?[\d.,]+$/.test(v))?num(v):v;
      }
      if(extra)extra(o);
      patch(storeKey,o);
    }
    function later(){clearTimeout(t);t=setTimeout(save,250);}
    for(var k in map){
      var el=document.getElementById(map[k]);
      if(el){el.addEventListener('input',later);el.addEventListener('change',later);}
    }
    window.addEventListener('beforeunload',save);
    return save;
  }

  /* ── tự lưu cho module có sẵn hàm saveXxx(): sau khi SV sửa ô (không lưu khi mới mở trang, tránh ghi đè số 0),
        gọi hàm lưu sau 0,5 giây, tắt toast. getFn trả về hàm lưu của module. ── */
  function autoRun(getFn){
    var touched=false,t=null;
    function run(){
      var fn=getFn();if(typeof fn!=='function')return;
      var old=window.toast;window.toast=function(){};
      try{fn();}catch(e){}finally{window.toast=old;}
    }
    function later(e){
      if(e&&e.target&&e.target.closest&&e.target.closest('#nm-debar'))return;
      touched=true;clearTimeout(t);t=setTimeout(run,500);
    }
    document.addEventListener('input',later);
    document.addEventListener('change',later);
    window.addEventListener('beforeunload',function(){if(touched)run();});
  }

  /* ── nhớ MỌI ô nhập của trang (theo id) và khôi phục khi mở lại trang.
        Lưu ở storeKey.ui_<tên file>. Khôi phục sau window.onload của module rồi bắn sự kiện input/change
        để các phép tính, chip đúng/sai tự chạy lại. ── */
  var UI_SKIP={button:1,submit:1,reset:1,file:1,password:1,hidden:1,image:1};
  function uiName(){return 'ui_'+(location.pathname.split('/').pop()||'index').replace(/\W/g,'_');}
  function uiFields(){
    return [].slice.call(document.querySelectorAll('input[id],select[id],textarea[id]')).filter(function(el){
      return !/^nm-/.test(el.id)&&!UI_SKIP[el.type];
    });
  }
  function persistUI(storeKey){
    var name=uiName(),t=null,restoring=false;
    function save(){
      if(restoring)return;
      var m={};
      uiFields().forEach(function(el){m[el.id]=(el.type==='checkbox'||el.type==='radio')?el.checked:el.value;});
      var d=rd(storeKey);d[name]=m;wr(storeKey,d);
    }
    function later(e){
      if(e&&e.target&&e.target.closest&&e.target.closest('#nm-debar'))return;
      clearTimeout(t);t=setTimeout(save,400);
    }
    document.addEventListener('input',later);
    document.addEventListener('change',later);
    window.addEventListener('beforeunload',function(){if(t)save();});
    window.addEventListener('load',function(){
      setTimeout(function(){
        var m=rd(storeKey)[name];if(!m)return;
        restoring=true;
        var old=window.toast;window.toast=function(){};
        try{
          uiFields().forEach(function(el){
            if(!(el.id in m))return;
            var v=m[el.id];
            if(el.type==='checkbox'||el.type==='radio'){if(el.checked===!!v)return;el.checked=!!v;}
            else{if(el.value===String(v))return;el.value=v;if(el.tagName==='SELECT'&&el.value!==String(v))return;}
            try{el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}catch(e){}
          });
        }finally{window.toast=old;restoring=false;}
      },80);
    });
  }

  /* ── dấu phẩy thập phân: gõ "18,5" trong ô số/chữ → thành 18.5 ── */
  function commaFix(root){
    (root||document).addEventListener('input',function(e){
      var el=e.target;
      if(!el||el.tagName!=='INPUT')return;
      if(el.type==='text'&&/^-?\d+,\d*$/.test(el.value))el.value=el.value.replace(',','.');
    },true);
  }

  /* ── IN / XUẤT PDF làm minh chứng: tiêu đề (họ tên, MSSV, đề, thời gian, tiến độ, số ô đã điền, đúng/sai),
        mở rộng mọi mục đang thu gọn, ẩn nút bấm; dùng hộp thoại in của trình duyệt → chọn "Lưu dưới dạng PDF". ── */
  function printEvidence(){
    var sv=rd('nmong_sv'),de=rd(K.p1).de_so||'—';
    var title=(document.querySelector('h1')||{}).textContent||document.title;
    var ins=[].slice.call(document.querySelectorAll('input[id],select[id],textarea[id]')).filter(function(el){
      return !/^nm-/.test(el.id)&&!el.readOnly&&!{hidden:1,button:1,submit:1,checkbox:1,radio:1,file:1}[el.type];
    });
    var seen={};ins=ins.filter(function(el){if(seen[el.id])return false;seen[el.id]=1;return true;});
    var filled=ins.filter(function(el){return el.value!=='';}).length;
    var ok=document.querySelectorAll('.chip.ok,.ci.ok,.ans-inp.ok,input.ok').length;
    var no=document.querySelectorAll('.chip.no,.ci.no,.ans-inp.no,input.no').length;
    var prog=(document.getElementById('prog-text')||{}).textContent||'';
    var now=new Date().toLocaleString('vi-VN');
    var hdr=document.createElement('div');hdr.id='nm-print-hdr';
    hdr.innerHTML='<div class="nm-ph-t">MINH CHỨNG LÀM ĐỒ ÁN NỀN MÓNG</div>'+
      '<div class="nm-ph-r"><b>Module:</b> '+String(title).replace(/\s+/g,' ').trim()+'</div>'+
      '<div class="nm-ph-r"><b>Họ và tên:</b> '+(sv.ten||'................................')+' &nbsp;&nbsp; <b>MSSV:</b> '+(sv.mssv||'..............')+' &nbsp;&nbsp; <b>Đề số:</b> '+de+'</div>'+
      '<div class="nm-ph-r"><b>Thời điểm in:</b> '+now+' &nbsp;&nbsp; <b>Ô đã điền:</b> '+filled+'/'+ins.length+
        (prog?(' &nbsp;&nbsp; <b>Tiến độ:</b> '+prog.trim()):'')+' &nbsp;&nbsp; <b>Đúng:</b> '+ok+' · <b>Chưa đúng:</b> '+no+'</div>';
    document.body.insertBefore(hdr,document.body.firstChild.nextSibling||document.body.firstChild);
    var opened=[].slice.call(document.querySelectorAll('.step-body.hide,.card-body.hide'));
    opened.forEach(function(e){e.classList.remove('hide');e.setAttribute('data-nm-hid','1');});
    // các tab-pane đang ẩn bằng style (vd. P3·M02: SPT / CPT / Vật liệu) cũng phải có mặt trong bản in
    var panes=[].slice.call(document.querySelectorAll('#m-tb,#m-spt,#m-cpt,#m-vl')).filter(function(e){return e.style.display==='none';});
    panes.forEach(function(e){e.style.display='block';});
    var oldTitle=document.title;
    document.title=['DoAn_NenMong',sv.mssv||'',(location.pathname.split('/').pop()||'').replace(/\.html$/,''),'de'+de].filter(Boolean).join('_');
    function restore(){
      window.removeEventListener('afterprint',restore);
      if(hdr.parentNode)hdr.parentNode.removeChild(hdr);
      opened.forEach(function(e){e.classList.add('hide');e.removeAttribute('data-nm-hid');});
      panes.forEach(function(e){e.style.display='none';});
      document.title=oldTitle;
    }
    window.addEventListener('afterprint',restore);
    setTimeout(function(){window.print();},100);
  }
  (function printCss(){
    var s=document.createElement('style');
    s.textContent='#nm-print-hdr{display:none}'+
      '@page{size:A4;margin:10mm}'+
      '@media print{'+
      '#nm-debar,button,.btn,.toast,#toast,.sticky-nav{display:none!important}'+
      '.hdr{position:static!important}.viz-panel{position:static!important}.two-pane{grid-template-columns:1fr!important}'+
      '#nm-print-hdr{display:block!important;border:2px solid #263238;padding:8px 12px;margin:0 0 10px;font:13px/1.5 system-ui,Segoe UI,sans-serif;color:#000;background:#fff!important}'+
      '#nm-print-hdr .nm-ph-t{font-weight:800;font-size:15px;margin-bottom:4px}'+
      '*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-shadow:none!important}'+
      'body{background:#fff!important;padding-bottom:0!important;margin-bottom:0!important}'+
      'main,.main,.container,.wrap{padding-bottom:0!important;margin-bottom:0!important}'+
      '[data-nm-hid]{display:block!important}'+
      'input,select,textarea{border:1px solid #444!important}'+
      '.card,.step,table,.size-analysis{break-inside:auto}'+
      'tr,.chip{break-inside:avoid}'+
      '}';
    (document.head||document.documentElement).appendChild(s);
  })();

  /* ── thanh “Đề số …” dán đầu trang các module: đổi đề ở bất kỳ module nào. ── */
  function deBar(opts){
    opts=opts||{};
    if(document.getElementById('nm-debar'))return;
    var cur=rd(K.p1).de_so||'';
    var bar=document.createElement('div');bar.id='nm-debar';
    bar.style.cssText='position:sticky;top:0;z-index:9998;display:flex;gap:10px;align-items:center;flex-wrap:wrap;'+
      'padding:6px 14px;background:#263238;color:#ECEFF1;font:600 .8rem/1.2 system-ui,Segoe UI,sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.25)';
    var sv0=rd('nmong_sv');
    var ist='width:130px;padding:3px 6px;border-radius:5px;border:1px solid #607D8B;background:#fff;color:#111;font:inherit';
    bar.innerHTML=(opts.noDe?'':('<span>Đề số</span>'+
      '<input id="nm-de" type="number" min="1" max="210" value="'+cur+'" placeholder="1–210" '+
        'style="width:78px;padding:3px 6px;border-radius:5px;border:1px solid #607D8B;background:#fff;color:#111;font:inherit">'+
      '<button id="nm-de-go" type="button" style="padding:3px 12px;border:0;border-radius:5px;background:#26A69A;color:#fff;font:inherit;cursor:pointer">Tải số liệu đề</button>'))+
      '<span id="nm-de-st" style="font-weight:500;opacity:.9">'+(opts.noDe&&cur?('Đề '+cur):'')+'</span>'+
      '<span style="flex:1"></span>'+
      '<input id="nm-sv-ten" type="text" placeholder="Họ và tên" value="'+(sv0.ten||'').replace(/"/g,'&quot;')+'" style="'+ist+'">'+
      '<input id="nm-sv-mssv" type="text" placeholder="MSSV" value="'+(sv0.mssv||'').replace(/"/g,'&quot;')+'" style="width:100px;'+ist.split(';').slice(1).join(';')+'">'+
      '<button id="nm-print" type="button" title="In hoặc lưu PDF làm minh chứng đã làm bài" style="padding:3px 12px;border:0;border-radius:5px;background:#FF8F00;color:#fff;font:inherit;cursor:pointer">In / Xuất PDF</button>';
    document.body.insertBefore(bar,document.body.firstChild);
    var st=document.getElementById('nm-de-st');
    var d1=rd(K.p1);
    if(!opts.noDe)st.textContent=cur?('Đang dùng đề '+cur+(d1.N0tc?' · N₀tc = '+d1.N0tc+' kN':'')+' — số liệu tự điền ở mọi module.'):'Chưa chọn đề — nhập số đề để tự điền số liệu mọi module.';
    function go(){
      var n=parseInt(document.getElementById('nm-de').value);
      var r0=rd(K.p1);
      if(r0.de_so&&String(r0.de_so)!==String(n)&&!confirm('Đổi từ đề '+r0.de_so+' sang đề '+n+'?\nSố liệu và kết quả đã làm của đề cũ ở cả 3 phần sẽ bị xóa.'))return;
      var r=applyDe(n,true);
      if(!r.ok){st.textContent=r.msg;st.style.color='#FFAB91';return;}
      st.textContent=r.msg+' Đang tải lại…';
      if(opts.onApply)opts.onApply(r);
      setTimeout(function(){location.reload();},350);
    }
    if(!opts.noDe){
      document.getElementById('nm-de-go').addEventListener('click',go);
      document.getElementById('nm-de').addEventListener('keydown',function(e){if(e.key==='Enter')go();});
    }
    function saveSV(){wr('nmong_sv',{ten:document.getElementById('nm-sv-ten').value.trim(),mssv:document.getElementById('nm-sv-mssv').value.trim()});}
    document.getElementById('nm-sv-ten').addEventListener('input',saveSV);
    document.getElementById('nm-sv-mssv').addEventListener('input',saveSV);
    document.getElementById('nm-print').addEventListener('click',function(){saveSV();printEvidence();});
  }

  return {K:K,rd:rd,wr:wr,patch:patch,num:num,soil:soil,coefA:coefA,applyDe:applyDe,fill:fill,autoSave:autoSave,autoRun:autoRun,persistUI:persistUI,commaFix:commaFix,deBar:deBar,printEvidence:printEvidence,LOAD_KEYS:LOAD_KEYS};
})();
