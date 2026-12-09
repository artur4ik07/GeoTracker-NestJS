/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 70.0, "minX": 0.0, "maxY": 3208.0, "series": [{"data": [[0.0, 70.0], [0.1, 78.0], [0.2, 79.0], [0.3, 85.0], [0.4, 87.0], [0.5, 89.0], [0.6, 90.0], [0.7, 91.0], [0.8, 92.0], [0.9, 93.0], [1.0, 94.0], [1.1, 96.0], [1.2, 96.0], [1.3, 99.0], [1.4, 99.0], [1.5, 100.0], [1.6, 101.0], [1.7, 102.0], [1.8, 103.0], [1.9, 103.0], [2.0, 104.0], [2.1, 105.0], [2.2, 105.0], [2.3, 106.0], [2.4, 107.0], [2.5, 109.0], [2.6, 112.0], [2.7, 115.0], [2.8, 117.0], [2.9, 121.0], [3.0, 123.0], [3.1, 127.0], [3.2, 128.0], [3.3, 129.0], [3.4, 132.0], [3.5, 136.0], [3.6, 139.0], [3.7, 144.0], [3.8, 148.0], [3.9, 152.0], [4.0, 153.0], [4.1, 156.0], [4.2, 169.0], [4.3, 172.0], [4.4, 179.0], [4.5, 185.0], [4.6, 194.0], [4.7, 198.0], [4.8, 205.0], [4.9, 208.0], [5.0, 210.0], [5.1, 211.0], [5.2, 213.0], [5.3, 214.0], [5.4, 216.0], [5.5, 216.0], [5.6, 217.0], [5.7, 219.0], [5.8, 220.0], [5.9, 221.0], [6.0, 221.0], [6.1, 224.0], [6.2, 225.0], [6.3, 226.0], [6.4, 227.0], [6.5, 229.0], [6.6, 229.0], [6.7, 230.0], [6.8, 231.0], [6.9, 232.0], [7.0, 233.0], [7.1, 234.0], [7.2, 236.0], [7.3, 237.0], [7.4, 238.0], [7.5, 239.0], [7.6, 240.0], [7.7, 241.0], [7.8, 242.0], [7.9, 243.0], [8.0, 244.0], [8.1, 245.0], [8.2, 246.0], [8.3, 247.0], [8.4, 248.0], [8.5, 249.0], [8.6, 250.0], [8.7, 251.0], [8.8, 252.0], [8.9, 253.0], [9.0, 254.0], [9.1, 254.0], [9.2, 255.0], [9.3, 256.0], [9.4, 257.0], [9.5, 258.0], [9.6, 258.0], [9.7, 259.0], [9.8, 259.0], [9.9, 260.0], [10.0, 261.0], [10.1, 261.0], [10.2, 262.0], [10.3, 263.0], [10.4, 263.0], [10.5, 264.0], [10.6, 265.0], [10.7, 265.0], [10.8, 266.0], [10.9, 267.0], [11.0, 267.0], [11.1, 268.0], [11.2, 268.0], [11.3, 269.0], [11.4, 270.0], [11.5, 271.0], [11.6, 271.0], [11.7, 272.0], [11.8, 272.0], [11.9, 273.0], [12.0, 273.0], [12.1, 273.0], [12.2, 274.0], [12.3, 274.0], [12.4, 275.0], [12.5, 275.0], [12.6, 275.0], [12.7, 276.0], [12.8, 276.0], [12.9, 276.0], [13.0, 277.0], [13.1, 277.0], [13.2, 278.0], [13.3, 278.0], [13.4, 278.0], [13.5, 279.0], [13.6, 279.0], [13.7, 279.0], [13.8, 280.0], [13.9, 280.0], [14.0, 281.0], [14.1, 281.0], [14.2, 281.0], [14.3, 282.0], [14.4, 282.0], [14.5, 283.0], [14.6, 283.0], [14.7, 284.0], [14.8, 284.0], [14.9, 285.0], [15.0, 285.0], [15.1, 286.0], [15.2, 286.0], [15.3, 287.0], [15.4, 287.0], [15.5, 288.0], [15.6, 288.0], [15.7, 289.0], [15.8, 289.0], [15.9, 290.0], [16.0, 290.0], [16.1, 291.0], [16.2, 291.0], [16.3, 292.0], [16.4, 292.0], [16.5, 293.0], [16.6, 294.0], [16.7, 295.0], [16.8, 295.0], [16.9, 296.0], [17.0, 296.0], [17.1, 297.0], [17.2, 298.0], [17.3, 298.0], [17.4, 299.0], [17.5, 300.0], [17.6, 300.0], [17.7, 301.0], [17.8, 301.0], [17.9, 302.0], [18.0, 302.0], [18.1, 302.0], [18.2, 303.0], [18.3, 303.0], [18.4, 304.0], [18.5, 304.0], [18.6, 305.0], [18.7, 305.0], [18.8, 306.0], [18.9, 306.0], [19.0, 306.0], [19.1, 307.0], [19.2, 307.0], [19.3, 308.0], [19.4, 308.0], [19.5, 309.0], [19.6, 309.0], [19.7, 309.0], [19.8, 310.0], [19.9, 310.0], [20.0, 310.0], [20.1, 311.0], [20.2, 311.0], [20.3, 312.0], [20.4, 312.0], [20.5, 312.0], [20.6, 313.0], [20.7, 313.0], [20.8, 313.0], [20.9, 314.0], [21.0, 314.0], [21.1, 315.0], [21.2, 315.0], [21.3, 316.0], [21.4, 316.0], [21.5, 317.0], [21.6, 317.0], [21.7, 318.0], [21.8, 318.0], [21.9, 318.0], [22.0, 319.0], [22.1, 319.0], [22.2, 320.0], [22.3, 321.0], [22.4, 321.0], [22.5, 322.0], [22.6, 322.0], [22.7, 323.0], [22.8, 323.0], [22.9, 324.0], [23.0, 324.0], [23.1, 325.0], [23.2, 325.0], [23.3, 325.0], [23.4, 326.0], [23.5, 326.0], [23.6, 327.0], [23.7, 327.0], [23.8, 327.0], [23.9, 328.0], [24.0, 328.0], [24.1, 328.0], [24.2, 329.0], [24.3, 329.0], [24.4, 329.0], [24.5, 330.0], [24.6, 330.0], [24.7, 331.0], [24.8, 331.0], [24.9, 331.0], [25.0, 332.0], [25.1, 332.0], [25.2, 333.0], [25.3, 333.0], [25.4, 333.0], [25.5, 334.0], [25.6, 334.0], [25.7, 335.0], [25.8, 335.0], [25.9, 336.0], [26.0, 336.0], [26.1, 336.0], [26.2, 337.0], [26.3, 337.0], [26.4, 338.0], [26.5, 338.0], [26.6, 338.0], [26.7, 339.0], [26.8, 339.0], [26.9, 339.0], [27.0, 340.0], [27.1, 340.0], [27.2, 340.0], [27.3, 341.0], [27.4, 341.0], [27.5, 342.0], [27.6, 342.0], [27.7, 343.0], [27.8, 343.0], [27.9, 344.0], [28.0, 344.0], [28.1, 345.0], [28.2, 345.0], [28.3, 346.0], [28.4, 346.0], [28.5, 346.0], [28.6, 347.0], [28.7, 347.0], [28.8, 348.0], [28.9, 348.0], [29.0, 349.0], [29.1, 349.0], [29.2, 350.0], [29.3, 350.0], [29.4, 350.0], [29.5, 351.0], [29.6, 351.0], [29.7, 352.0], [29.8, 352.0], [29.9, 353.0], [30.0, 353.0], [30.1, 354.0], [30.2, 354.0], [30.3, 354.0], [30.4, 355.0], [30.5, 355.0], [30.6, 355.0], [30.7, 356.0], [30.8, 356.0], [30.9, 356.0], [31.0, 357.0], [31.1, 357.0], [31.2, 357.0], [31.3, 358.0], [31.4, 358.0], [31.5, 358.0], [31.6, 359.0], [31.7, 359.0], [31.8, 360.0], [31.9, 360.0], [32.0, 360.0], [32.1, 360.0], [32.2, 361.0], [32.3, 361.0], [32.4, 362.0], [32.5, 362.0], [32.6, 362.0], [32.7, 363.0], [32.8, 363.0], [32.9, 363.0], [33.0, 364.0], [33.1, 364.0], [33.2, 365.0], [33.3, 365.0], [33.4, 366.0], [33.5, 366.0], [33.6, 366.0], [33.7, 366.0], [33.8, 366.0], [33.9, 367.0], [34.0, 367.0], [34.1, 368.0], [34.2, 368.0], [34.3, 369.0], [34.4, 369.0], [34.5, 369.0], [34.6, 370.0], [34.7, 370.0], [34.8, 370.0], [34.9, 371.0], [35.0, 371.0], [35.1, 371.0], [35.2, 372.0], [35.3, 372.0], [35.4, 373.0], [35.5, 373.0], [35.6, 373.0], [35.7, 374.0], [35.8, 374.0], [35.9, 374.0], [36.0, 375.0], [36.1, 375.0], [36.2, 375.0], [36.3, 376.0], [36.4, 376.0], [36.5, 376.0], [36.6, 377.0], [36.7, 377.0], [36.8, 377.0], [36.9, 378.0], [37.0, 378.0], [37.1, 378.0], [37.2, 379.0], [37.3, 379.0], [37.4, 380.0], [37.5, 380.0], [37.6, 380.0], [37.7, 381.0], [37.8, 381.0], [37.9, 382.0], [38.0, 382.0], [38.1, 382.0], [38.2, 382.0], [38.3, 383.0], [38.4, 383.0], [38.5, 384.0], [38.6, 384.0], [38.7, 384.0], [38.8, 385.0], [38.9, 385.0], [39.0, 385.0], [39.1, 386.0], [39.2, 386.0], [39.3, 387.0], [39.4, 387.0], [39.5, 388.0], [39.6, 388.0], [39.7, 388.0], [39.8, 389.0], [39.9, 389.0], [40.0, 389.0], [40.1, 390.0], [40.2, 390.0], [40.3, 391.0], [40.4, 391.0], [40.5, 391.0], [40.6, 392.0], [40.7, 392.0], [40.8, 392.0], [40.9, 393.0], [41.0, 393.0], [41.1, 393.0], [41.2, 394.0], [41.3, 394.0], [41.4, 395.0], [41.5, 395.0], [41.6, 395.0], [41.7, 396.0], [41.8, 396.0], [41.9, 397.0], [42.0, 397.0], [42.1, 398.0], [42.2, 398.0], [42.3, 399.0], [42.4, 399.0], [42.5, 400.0], [42.6, 400.0], [42.7, 401.0], [42.8, 401.0], [42.9, 401.0], [43.0, 402.0], [43.1, 402.0], [43.2, 403.0], [43.3, 403.0], [43.4, 403.0], [43.5, 404.0], [43.6, 404.0], [43.7, 405.0], [43.8, 405.0], [43.9, 405.0], [44.0, 406.0], [44.1, 406.0], [44.2, 407.0], [44.3, 407.0], [44.4, 407.0], [44.5, 408.0], [44.6, 408.0], [44.7, 409.0], [44.8, 409.0], [44.9, 410.0], [45.0, 410.0], [45.1, 411.0], [45.2, 411.0], [45.3, 411.0], [45.4, 412.0], [45.5, 412.0], [45.6, 413.0], [45.7, 413.0], [45.8, 413.0], [45.9, 414.0], [46.0, 414.0], [46.1, 415.0], [46.2, 415.0], [46.3, 415.0], [46.4, 416.0], [46.5, 416.0], [46.6, 416.0], [46.7, 417.0], [46.8, 417.0], [46.9, 418.0], [47.0, 418.0], [47.1, 418.0], [47.2, 419.0], [47.3, 419.0], [47.4, 420.0], [47.5, 420.0], [47.6, 421.0], [47.7, 421.0], [47.8, 422.0], [47.9, 422.0], [48.0, 423.0], [48.1, 423.0], [48.2, 424.0], [48.3, 424.0], [48.4, 425.0], [48.5, 425.0], [48.6, 425.0], [48.7, 426.0], [48.8, 426.0], [48.9, 427.0], [49.0, 427.0], [49.1, 427.0], [49.2, 427.0], [49.3, 428.0], [49.4, 428.0], [49.5, 429.0], [49.6, 429.0], [49.7, 429.0], [49.8, 430.0], [49.9, 430.0], [50.0, 430.0], [50.1, 431.0], [50.2, 431.0], [50.3, 431.0], [50.4, 432.0], [50.5, 432.0], [50.6, 433.0], [50.7, 433.0], [50.8, 433.0], [50.9, 433.0], [51.0, 434.0], [51.1, 434.0], [51.2, 435.0], [51.3, 435.0], [51.4, 435.0], [51.5, 436.0], [51.6, 436.0], [51.7, 436.0], [51.8, 437.0], [51.9, 437.0], [52.0, 437.0], [52.1, 437.0], [52.2, 438.0], [52.3, 438.0], [52.4, 439.0], [52.5, 439.0], [52.6, 439.0], [52.7, 439.0], [52.8, 440.0], [52.9, 440.0], [53.0, 441.0], [53.1, 441.0], [53.2, 441.0], [53.3, 442.0], [53.4, 442.0], [53.5, 443.0], [53.6, 443.0], [53.7, 443.0], [53.8, 444.0], [53.9, 444.0], [54.0, 444.0], [54.1, 445.0], [54.2, 445.0], [54.3, 446.0], [54.4, 446.0], [54.5, 446.0], [54.6, 447.0], [54.7, 447.0], [54.8, 448.0], [54.9, 448.0], [55.0, 449.0], [55.1, 449.0], [55.2, 450.0], [55.3, 450.0], [55.4, 450.0], [55.5, 451.0], [55.6, 451.0], [55.7, 451.0], [55.8, 452.0], [55.9, 452.0], [56.0, 452.0], [56.1, 453.0], [56.2, 453.0], [56.3, 453.0], [56.4, 454.0], [56.5, 454.0], [56.6, 454.0], [56.7, 455.0], [56.8, 455.0], [56.9, 455.0], [57.0, 456.0], [57.1, 456.0], [57.2, 456.0], [57.3, 456.0], [57.4, 457.0], [57.5, 457.0], [57.6, 457.0], [57.7, 458.0], [57.8, 458.0], [57.9, 458.0], [58.0, 459.0], [58.1, 459.0], [58.2, 459.0], [58.3, 460.0], [58.4, 460.0], [58.5, 460.0], [58.6, 461.0], [58.7, 461.0], [58.8, 461.0], [58.9, 462.0], [59.0, 462.0], [59.1, 463.0], [59.2, 463.0], [59.3, 464.0], [59.4, 464.0], [59.5, 465.0], [59.6, 465.0], [59.7, 466.0], [59.8, 466.0], [59.9, 467.0], [60.0, 467.0], [60.1, 468.0], [60.2, 468.0], [60.3, 469.0], [60.4, 469.0], [60.5, 470.0], [60.6, 470.0], [60.7, 471.0], [60.8, 471.0], [60.9, 472.0], [61.0, 472.0], [61.1, 473.0], [61.2, 473.0], [61.3, 474.0], [61.4, 474.0], [61.5, 474.0], [61.6, 475.0], [61.7, 475.0], [61.8, 476.0], [61.9, 477.0], [62.0, 477.0], [62.1, 478.0], [62.2, 478.0], [62.3, 479.0], [62.4, 479.0], [62.5, 480.0], [62.6, 481.0], [62.7, 481.0], [62.8, 482.0], [62.9, 482.0], [63.0, 483.0], [63.1, 484.0], [63.2, 484.0], [63.3, 484.0], [63.4, 485.0], [63.5, 486.0], [63.6, 487.0], [63.7, 487.0], [63.8, 488.0], [63.9, 489.0], [64.0, 489.0], [64.1, 490.0], [64.2, 490.0], [64.3, 491.0], [64.4, 492.0], [64.5, 493.0], [64.6, 493.0], [64.7, 494.0], [64.8, 494.0], [64.9, 495.0], [65.0, 495.0], [65.1, 496.0], [65.2, 496.0], [65.3, 497.0], [65.4, 497.0], [65.5, 498.0], [65.6, 499.0], [65.7, 499.0], [65.8, 500.0], [65.9, 501.0], [66.0, 501.0], [66.1, 502.0], [66.2, 502.0], [66.3, 502.0], [66.4, 503.0], [66.5, 503.0], [66.6, 504.0], [66.7, 504.0], [66.8, 505.0], [66.9, 505.0], [67.0, 506.0], [67.1, 506.0], [67.2, 507.0], [67.3, 507.0], [67.4, 507.0], [67.5, 508.0], [67.6, 509.0], [67.7, 509.0], [67.8, 510.0], [67.9, 510.0], [68.0, 511.0], [68.1, 511.0], [68.2, 511.0], [68.3, 512.0], [68.4, 512.0], [68.5, 513.0], [68.6, 513.0], [68.7, 514.0], [68.8, 515.0], [68.9, 515.0], [69.0, 516.0], [69.1, 516.0], [69.2, 517.0], [69.3, 517.0], [69.4, 518.0], [69.5, 518.0], [69.6, 519.0], [69.7, 519.0], [69.8, 519.0], [69.9, 520.0], [70.0, 520.0], [70.1, 521.0], [70.2, 521.0], [70.3, 522.0], [70.4, 522.0], [70.5, 523.0], [70.6, 523.0], [70.7, 524.0], [70.8, 524.0], [70.9, 525.0], [71.0, 526.0], [71.1, 526.0], [71.2, 527.0], [71.3, 528.0], [71.4, 528.0], [71.5, 529.0], [71.6, 529.0], [71.7, 530.0], [71.8, 530.0], [71.9, 531.0], [72.0, 532.0], [72.1, 532.0], [72.2, 533.0], [72.3, 533.0], [72.4, 534.0], [72.5, 534.0], [72.6, 535.0], [72.7, 536.0], [72.8, 537.0], [72.9, 537.0], [73.0, 538.0], [73.1, 538.0], [73.2, 539.0], [73.3, 539.0], [73.4, 540.0], [73.5, 540.0], [73.6, 541.0], [73.7, 542.0], [73.8, 542.0], [73.9, 543.0], [74.0, 543.0], [74.1, 544.0], [74.2, 544.0], [74.3, 545.0], [74.4, 545.0], [74.5, 546.0], [74.6, 547.0], [74.7, 547.0], [74.8, 548.0], [74.9, 548.0], [75.0, 549.0], [75.1, 549.0], [75.2, 550.0], [75.3, 550.0], [75.4, 550.0], [75.5, 551.0], [75.6, 551.0], [75.7, 552.0], [75.8, 553.0], [75.9, 553.0], [76.0, 554.0], [76.1, 554.0], [76.2, 555.0], [76.3, 555.0], [76.4, 556.0], [76.5, 556.0], [76.6, 556.0], [76.7, 557.0], [76.8, 557.0], [76.9, 558.0], [77.0, 558.0], [77.1, 559.0], [77.2, 559.0], [77.3, 560.0], [77.4, 561.0], [77.5, 561.0], [77.6, 562.0], [77.7, 562.0], [77.8, 563.0], [77.9, 563.0], [78.0, 564.0], [78.1, 564.0], [78.2, 564.0], [78.3, 565.0], [78.4, 565.0], [78.5, 566.0], [78.6, 566.0], [78.7, 567.0], [78.8, 567.0], [78.9, 568.0], [79.0, 569.0], [79.1, 570.0], [79.2, 570.0], [79.3, 571.0], [79.4, 572.0], [79.5, 572.0], [79.6, 573.0], [79.7, 574.0], [79.8, 574.0], [79.9, 575.0], [80.0, 576.0], [80.1, 577.0], [80.2, 577.0], [80.3, 578.0], [80.4, 578.0], [80.5, 579.0], [80.6, 580.0], [80.7, 580.0], [80.8, 580.0], [80.9, 581.0], [81.0, 582.0], [81.1, 583.0], [81.2, 584.0], [81.3, 584.0], [81.4, 584.0], [81.5, 585.0], [81.6, 586.0], [81.7, 586.0], [81.8, 587.0], [81.9, 588.0], [82.0, 588.0], [82.1, 589.0], [82.2, 589.0], [82.3, 590.0], [82.4, 591.0], [82.5, 591.0], [82.6, 592.0], [82.7, 593.0], [82.8, 594.0], [82.9, 595.0], [83.0, 596.0], [83.1, 597.0], [83.2, 597.0], [83.3, 598.0], [83.4, 599.0], [83.5, 600.0], [83.6, 601.0], [83.7, 602.0], [83.8, 603.0], [83.9, 604.0], [84.0, 605.0], [84.1, 606.0], [84.2, 608.0], [84.3, 609.0], [84.4, 610.0], [84.5, 611.0], [84.6, 612.0], [84.7, 614.0], [84.8, 615.0], [84.9, 616.0], [85.0, 617.0], [85.1, 618.0], [85.2, 619.0], [85.3, 620.0], [85.4, 622.0], [85.5, 622.0], [85.6, 623.0], [85.7, 625.0], [85.8, 625.0], [85.9, 627.0], [86.0, 628.0], [86.1, 629.0], [86.2, 630.0], [86.3, 631.0], [86.4, 632.0], [86.5, 633.0], [86.6, 634.0], [86.7, 635.0], [86.8, 637.0], [86.9, 638.0], [87.0, 639.0], [87.1, 640.0], [87.2, 641.0], [87.3, 642.0], [87.4, 643.0], [87.5, 645.0], [87.6, 646.0], [87.7, 647.0], [87.8, 648.0], [87.9, 649.0], [88.0, 650.0], [88.1, 652.0], [88.2, 653.0], [88.3, 655.0], [88.4, 657.0], [88.5, 657.0], [88.6, 658.0], [88.7, 660.0], [88.8, 661.0], [88.9, 662.0], [89.0, 663.0], [89.1, 664.0], [89.2, 665.0], [89.3, 666.0], [89.4, 667.0], [89.5, 668.0], [89.6, 669.0], [89.7, 671.0], [89.8, 672.0], [89.9, 673.0], [90.0, 674.0], [90.1, 675.0], [90.2, 677.0], [90.3, 679.0], [90.4, 680.0], [90.5, 680.0], [90.6, 682.0], [90.7, 683.0], [90.8, 684.0], [90.9, 684.0], [91.0, 685.0], [91.1, 686.0], [91.2, 687.0], [91.3, 688.0], [91.4, 689.0], [91.5, 690.0], [91.6, 691.0], [91.7, 692.0], [91.8, 693.0], [91.9, 694.0], [92.0, 696.0], [92.1, 697.0], [92.2, 698.0], [92.3, 699.0], [92.4, 700.0], [92.5, 702.0], [92.6, 703.0], [92.7, 705.0], [92.8, 707.0], [92.9, 707.0], [93.0, 710.0], [93.1, 712.0], [93.2, 713.0], [93.3, 714.0], [93.4, 716.0], [93.5, 717.0], [93.6, 718.0], [93.7, 720.0], [93.8, 721.0], [93.9, 723.0], [94.0, 724.0], [94.1, 726.0], [94.2, 728.0], [94.3, 730.0], [94.4, 732.0], [94.5, 734.0], [94.6, 737.0], [94.7, 739.0], [94.8, 740.0], [94.9, 743.0], [95.0, 745.0], [95.1, 748.0], [95.2, 751.0], [95.3, 754.0], [95.4, 756.0], [95.5, 760.0], [95.6, 764.0], [95.7, 768.0], [95.8, 773.0], [95.9, 776.0], [96.0, 780.0], [96.1, 785.0], [96.2, 789.0], [96.3, 791.0], [96.4, 793.0], [96.5, 798.0], [96.6, 801.0], [96.7, 807.0], [96.8, 810.0], [96.9, 816.0], [97.0, 820.0], [97.1, 826.0], [97.2, 830.0], [97.3, 834.0], [97.4, 837.0], [97.5, 841.0], [97.6, 846.0], [97.7, 849.0], [97.8, 853.0], [97.9, 856.0], [98.0, 861.0], [98.1, 865.0], [98.2, 874.0], [98.3, 886.0], [98.4, 895.0], [98.5, 908.0], [98.6, 919.0], [98.7, 933.0], [98.8, 941.0], [98.9, 958.0], [99.0, 988.0], [99.1, 1011.0], [99.2, 1053.0], [99.3, 1092.0], [99.4, 1154.0], [99.5, 1217.0], [99.6, 1322.0], [99.7, 1398.0], [99.8, 1423.0], [99.9, 1784.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 3161.0, "series": [{"data": [[0.0, 181.0], [600.0, 1123.0], [700.0, 529.0], [800.0, 240.0], [900.0, 81.0], [1000.0, 30.0], [1100.0, 23.0], [1200.0, 11.0], [1300.0, 16.0], [1400.0, 24.0], [1500.0, 1.0], [100.0, 417.0], [1700.0, 1.0], [1900.0, 1.0], [2100.0, 1.0], [2200.0, 2.0], [2800.0, 2.0], [2700.0, 1.0], [3000.0, 2.0], [3100.0, 2.0], [200.0, 1617.0], [3200.0, 1.0], [300.0, 3161.0], [400.0, 2953.0], [500.0, 2248.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 3200.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 14.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 8347.0, "series": [{"data": [[0.0, 8347.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 4307.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 14.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 48.60344827586199, "minX": 1.79684064E12, "maxY": 50.0, "series": [{"data": [[1.79684076E12, 49.70881863560734], [1.79684064E12, 48.60344827586199], [1.7968407E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684076E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 295.0, "minX": 1.0, "maxY": 2398.333333333333, "series": [{"data": [[2.0, 773.0], [3.0, 779.0], [4.0, 791.0], [5.0, 792.0], [6.0, 798.0], [7.0, 808.0], [8.0, 809.0], [9.0, 807.0], [10.0, 808.0], [11.0, 727.0], [12.0, 724.0], [13.0, 715.0], [14.0, 716.0], [15.0, 717.0], [16.0, 714.0], [17.0, 718.0], [18.0, 720.0], [19.0, 1783.5], [20.0, 2398.333333333333], [21.0, 2384.8571428571427], [22.0, 1247.1428571428573], [23.0, 666.0], [24.0, 871.3333333333334], [25.0, 651.5], [26.0, 491.3333333333333], [27.0, 684.0], [28.0, 581.5], [29.0, 517.6666666666666], [30.0, 341.0], [31.0, 713.0], [32.0, 295.0], [33.0, 399.99999999999994], [34.0, 564.4166666666666], [35.0, 652.5], [36.0, 632.8], [37.0, 656.8181818181819], [38.0, 778.6363636363636], [39.0, 822.7777777777778], [40.0, 844.0], [41.0, 858.8181818181819], [42.0, 846.8333333333333], [43.0, 869.8888888888889], [44.0, 749.1666666666666], [45.0, 677.3571428571429], [46.0, 638.1666666666666], [47.0, 720.8461538461538], [48.0, 674.75], [49.0, 738.0833333333333], [50.0, 443.51418439716326], [1.0, 769.0]], "isOverall": false, "label": "location", "isController": false}, {"data": [[49.71787180296821, 450.897537101357]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 4989.933333333333, "minX": 1.79684064E12, "maxY": 31272.516666666666, "series": [{"data": [[1.79684076E12, 19406.166666666668], [1.79684064E12, 7759.133333333333], [1.7968407E12, 31272.516666666666]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684076E12, 12480.766666666666], [1.79684064E12, 4989.933333333333], [1.7968407E12, 20111.033333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684076E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 427.54290468267203, "minX": 1.79684064E12, "maxY": 547.7372175980986, "series": [{"data": [[1.79684076E12, 427.54290468267203], [1.79684064E12, 547.7372175980986], [1.7968407E12, 441.36347543885523]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684076E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 427.5348229141906, "minX": 1.79684064E12, "maxY": 547.6771700356713, "series": [{"data": [[1.79684076E12, 427.5348229141906], [1.79684064E12, 547.6771700356713], [1.7968407E12, 441.34754388552784]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684076E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79684064E12, "maxY": 21.335909631391225, "series": [{"data": [[1.79684076E12, 0.0], [1.79684064E12, 21.335909631391225], [1.7968407E12, 2.291193391355665]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684076E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 70.0, "minX": 1.79684064E12, "maxY": 3208.0, "series": [{"data": [[1.79684076E12, 1156.0], [1.79684064E12, 3208.0], [1.7968407E12, 1474.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684076E12, 625.0], [1.79684064E12, 746.7], [1.7968407E12, 668.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684076E12, 958.0], [1.79684064E12, 1346.7800000000025], [1.7968407E12, 948.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684076E12, 685.0], [1.79684064E12, 834.0], [1.7968407E12, 748.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684076E12, 179.0], [1.79684064E12, 93.0], [1.7968407E12, 70.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684076E12, 401.0], [1.79684064E12, 493.0], [1.7968407E12, 425.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684076E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 103.0, "minX": 8.0, "maxY": 2250.0, "series": [{"data": [[8.0, 602.5], [14.0, 785.0], [15.0, 266.0], [18.0, 2250.0], [28.0, 1233.5], [42.0, 842.0], [47.0, 641.0], [51.0, 690.0], [58.0, 738.0], [61.0, 707.0], [64.0, 764.0], [66.0, 755.5], [67.0, 1022.0], [69.0, 657.0], [68.0, 622.0], [71.0, 564.0], [74.0, 680.0], [73.0, 602.5], [77.0, 628.5], [81.0, 642.5], [82.0, 600.5], [83.0, 555.0], [84.0, 555.0], [85.0, 551.0], [86.0, 559.5], [88.0, 591.5], [89.0, 700.0], [94.0, 506.0], [93.0, 525.0], [92.0, 496.5], [95.0, 583.0], [97.0, 542.0], [99.0, 540.5], [96.0, 473.0], [98.0, 530.5], [100.0, 481.5], [103.0, 463.0], [101.0, 534.0], [104.0, 446.0], [110.0, 423.0], [108.0, 461.0], [109.0, 416.0], [111.0, 526.0], [113.0, 390.5], [112.0, 448.5], [114.0, 392.0], [118.0, 419.0], [117.0, 432.0], [116.0, 423.0], [119.0, 405.0], [121.0, 399.5], [123.0, 424.0], [125.0, 458.0], [126.0, 428.5], [124.0, 422.0], [127.0, 416.5], [128.0, 425.0], [132.0, 399.0], [133.0, 405.0], [134.0, 406.0], [129.0, 353.0], [136.0, 395.0], [141.0, 305.0], [149.0, 333.0], [147.0, 330.0], [145.0, 354.0], [144.0, 310.5], [154.0, 286.5], [152.0, 331.5], [163.0, 343.0], [175.0, 251.0], [170.0, 336.0], [169.0, 296.0], [176.0, 314.0], [180.0, 236.5], [454.0, 103.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 454.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 103.0, "minX": 8.0, "maxY": 2249.0, "series": [{"data": [[8.0, 602.0], [14.0, 785.0], [15.0, 266.0], [18.0, 2249.0], [28.0, 1233.5], [42.0, 842.0], [47.0, 641.0], [51.0, 690.0], [58.0, 738.0], [61.0, 707.0], [64.0, 764.0], [66.0, 755.5], [67.0, 1022.0], [69.0, 657.0], [68.0, 622.0], [71.0, 564.0], [74.0, 680.0], [73.0, 602.5], [77.0, 628.5], [81.0, 642.5], [82.0, 600.5], [83.0, 555.0], [84.0, 555.0], [85.0, 551.0], [86.0, 559.5], [88.0, 591.5], [89.0, 700.0], [94.0, 506.0], [93.0, 525.0], [92.0, 496.5], [95.0, 583.0], [97.0, 542.0], [99.0, 540.5], [96.0, 473.0], [98.0, 530.5], [100.0, 481.5], [103.0, 463.0], [101.0, 534.0], [104.0, 446.0], [110.0, 423.0], [108.0, 461.0], [109.0, 416.0], [111.0, 526.0], [113.0, 390.0], [112.0, 448.5], [114.0, 392.0], [118.0, 419.0], [117.0, 432.0], [116.0, 423.0], [119.0, 405.0], [121.0, 399.5], [123.0, 424.0], [125.0, 458.0], [126.0, 428.5], [124.0, 422.0], [127.0, 416.5], [128.0, 425.0], [132.0, 399.0], [133.0, 404.5], [134.0, 406.0], [129.0, 353.0], [136.0, 395.0], [141.0, 305.0], [149.0, 333.0], [147.0, 330.0], [145.0, 354.0], [144.0, 310.5], [154.0, 286.5], [152.0, 331.5], [163.0, 343.0], [175.0, 251.0], [170.0, 336.0], [169.0, 296.0], [176.0, 314.0], [180.0, 236.5], [454.0, 103.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 454.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 28.866666666666667, "minX": 1.79684064E12, "maxY": 112.98333333333333, "series": [{"data": [[1.79684076E12, 69.28333333333333], [1.79684064E12, 28.866666666666667], [1.7968407E12, 112.98333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684076E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 28.033333333333335, "minX": 1.79684064E12, "maxY": 112.98333333333333, "series": [{"data": [[1.79684076E12, 70.11666666666666], [1.79684064E12, 28.033333333333335], [1.7968407E12, 112.98333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684076E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 28.033333333333335, "minX": 1.79684064E12, "maxY": 112.98333333333333, "series": [{"data": [[1.79684076E12, 70.11666666666666], [1.79684064E12, 28.033333333333335], [1.7968407E12, 112.98333333333333]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684076E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 28.033333333333335, "minX": 1.79684064E12, "maxY": 112.98333333333333, "series": [{"data": [[1.79684076E12, 70.11666666666666], [1.79684064E12, 28.033333333333335], [1.7968407E12, 112.98333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684076E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

